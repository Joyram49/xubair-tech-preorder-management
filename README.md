# Preorder Manager

A small admin tool for managing product preorders — list, search, filter,
sort, paginate, view, create, edit, and delete.

## Tech stack

| Concern              | Choice                                                     |
| -------------------- | ---------------------------------------------------------- |
| Framework            | Next.js 16 (App Router, Server Components, Server Actions) |
| Database             | Postgres via Supabase                                      |
| ORM                  | Prisma 7 (`@prisma/adapter-pg` driver adapter)             |
| UI components        | shadcn-style primitives (Radix UI + Tailwind)              |
| Data table           | TanStack Table                                             |
| Animation            | Framer Motion                                              |
| Validation           | Zod                                                        |
| Styling              | Tailwind CSS v4                                            |
| Linting / formatting | ESLint + Prettier                                          |

## Extra work beyond the base spec

- **Search with live suggestions** — debounced (300ms) search box matched
  against product name. Typing shows a keyboard-navigable suggestions
  dropdown (↑/↓/Enter/Escape); picking a suggestion opens that preorder's
  view page. Pressing Enter with nothing highlighted filters the table
  itself instead. Stale/out-of-order responses are discarded.
- **Read-only view page** (`/preorders/[id]`) — reachable from the search
  suggestions or the eye icon on each row, with Back/Edit buttons.
- **Form validation** — Zod schema shared by client and server, with
  inline field errors and an end-date-after-start-date check.
- **Animations** — animated row enter/exit on the table (Framer Motion),
  optimistic status switch with toast feedback, loading skeletons on every
  route.

## Project structure

```structure
prisma/
  schema.prisma          Preorder model + PreorderWhen enum
  seed.ts                Seeds 8 sample preorders matching the UI mock
src/
  app/
    page.tsx              List page (Server Component)
    loading.tsx            List page skeleton
    layout.tsx              Root layout + toaster
    preorders/
      new/page.tsx          Create page
      [id]/page.tsx          Read-only view page (404s via not-found.tsx)
      [id]/edit/page.tsx      Update page (404s via not-found.tsx if missing)
  components/
    preorders/              Feature components (table columns, search box,
                             filters, sort dropdown, pagination, form, view,
                             row actions, status switch, empty state)
    ui/                      shadcn-style primitives
  hooks/
    use-debounced-value.ts   Generic debounce-by-value hook
  lib/
    actions/preorders.ts     Server Actions: create, update, delete, toggle,
                             search suggestions
    data/preorders.ts        Read queries: list (filter/sort/search/
                             paginate), byId, suggestions
    validations/preorder.ts  Zod schema shared by client + server
    search-params.ts         URL <-> typed query parsing (incl. `search`)
    prisma.ts                Prisma client singleton (pg driver adapter)
    date.ts                  Date formatting helpers
  types/preorder.ts          Shared domain types and labels
```

## Getting started

```bash
npm install
cp .env.example .env
# fill in DATABASE_URL and DIRECT_URL with your Supabase connection strings
npx prisma migrate dev --name init
npm run db:seed   # optional, populates 8 sample preorders
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
