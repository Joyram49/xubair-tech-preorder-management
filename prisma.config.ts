import "dotenv/config";

import path from "node:path";

import { defineConfig } from "prisma/config";

// Prisma ORM 7 moved connection URLs out of schema.prisma and into this
// config file. This URL is used by the Prisma CLI only (migrate, db push,
// studio, generate --sql) — never by the running app.
//
// We point it at the *direct* connection (Supabase port 5432) rather than
// the pooled one, because Prisma Migrate's schema engine needs a single
// long-lived connection and doesn't work reliably through PgBouncer/
// Supavisor's transaction-mode pooler (port 6543).
//
// The app itself (src/lib/prisma.ts) connects through the pooled
// DATABASE_URL via the @prisma/adapter-pg driver adapter, completely
// independently of this file.
//
// We read `process.env` directly here (rather than the `env()` helper from
// `prisma/config`) because `env()` throws if the variable is unset — and
// `prisma generate` runs (e.g. on `npm install`, in CI, in Docker builds)
// even when no database is configured yet, since it only needs the schema
// file, not a live connection.
export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: {
    path: path.join("prisma", "migrations"),
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
