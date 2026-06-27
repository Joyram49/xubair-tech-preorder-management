import "server-only";

import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type {
  PreorderListQuery,
  PreorderListResult,
  PreorderSuggestion,
  SortField,
} from "@/types/preorder";

const SORT_FIELD_TO_COLUMN: Record<
  SortField,
  keyof Prisma.PreorderOrderByWithRelationInput
> = {
  name: "name",
  createdAt: "createdAt",
  startsAt: "startsAt",
  endsAt: "endsAt",
};

function buildWhere(
  status: PreorderListQuery["status"],
  search: string,
): Prisma.PreorderWhereInput {
  const where: Prisma.PreorderWhereInput = {};

  if (status === "active") where.isActive = true;
  else if (status === "inactive") where.isActive = false;

  if (search) {
    // `mode: "insensitive"` is the Postgres-only case-insensitive match;
    // Prisma compiles it to `ILIKE` against the database.
    where.name = { contains: search, mode: "insensitive" };
  }

  return where;
}

/**
 * Fetches a page of preorders from the database, applying the status
 * filter, name search, sort, and pagination described by `query`. All of
 * this is pushed down to Postgres via Prisma rather than handled in memory.
 */
export async function getPreorders(
  query: PreorderListQuery,
): Promise<PreorderListResult> {
  const { status, search, sortField, sortDirection, page, pageSize } = query;

  const where = buildWhere(status, search);
  const orderBy: Prisma.PreorderOrderByWithRelationInput = {
    [SORT_FIELD_TO_COLUMN[sortField]]: sortDirection,
  };

  const [preorders, total] = await prisma.$transaction([
    prisma.preorder.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.preorder.count({ where }),
  ]);

  return { preorders, total, page, pageSize };
}

export async function getPreorderById(id: string) {
  return prisma.preorder.findUnique({ where: { id } });
}

export async function getStatusCounts() {
  const [all, active, inactive] = await prisma.$transaction([
    prisma.preorder.count(),
    prisma.preorder.count({ where: { isActive: true } }),
    prisma.preorder.count({ where: { isActive: false } }),
  ]);

  return { all, active, inactive };
}

/**
 * Lightweight lookup backing the search box's suggestions dropdown. Matches
 * by product name, returns only the handful of fields the dropdown needs,
 * and caps the result count — this runs on every debounced keystroke, so it
 * stays as cheap as possible.
 */
export async function getPreorderSuggestions(
  search: string,
  limit = 6,
): Promise<PreorderSuggestion[]> {
  const trimmed = search.trim();
  if (!trimmed) return [];

  return prisma.preorder.findMany({
    where: { name: { contains: trimmed, mode: "insensitive" } },
    select: { id: true, name: true, preorderWhen: true, isActive: true },
    orderBy: { name: "asc" },
    take: limit,
  });
}
