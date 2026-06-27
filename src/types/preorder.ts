import type { Preorder as PrismaPreorder, PreorderWhen } from "@prisma/client";

export type Preorder = PrismaPreorder;
export type { PreorderWhen };

/** Values accepted by the status filter tabs (UI-1). */
export type StatusFilter = "all" | "active" | "inactive";

/** Columns the list can be sorted by (UI-2). */
export type SortField = "name" | "createdAt" | "startsAt" | "endsAt";

export type SortDirection = "asc" | "desc";

/** Parsed + validated representation of the list page's URL search params. */
export interface PreorderListQuery {
  status: StatusFilter;
  sortField: SortField;
  sortDirection: SortDirection;
  page: number;
  pageSize: number;
  /** Free-text search, matched against the preorder name. */
  search: string;
}

export interface PreorderListResult {
  preorders: Preorder[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Minimal shape returned by the search-suggestions lookup — just enough to
 * render a dropdown row, not a full Preorder record.
 */
export interface PreorderSuggestion {
  id: string;
  name: string;
  preorderWhen: PreorderWhen;
  isActive: boolean;
}

/** Human-readable labels for the `preorderWhen` enum, used across list + form. */
export const PREORDER_WHEN_LABELS: Record<PreorderWhen, string> = {
  out_of_stock: "out-of-stock",
  regardless_of_stock: "regardless-of-stock",
};

export const PREORDER_WHEN_OPTIONS: { value: PreorderWhen; label: string }[] = [
  { value: "out_of_stock", label: "out-of-stock" },
  { value: "regardless_of_stock", label: "regardless-of-stock" },
];

export const SORT_FIELD_LABELS: Record<SortField, string> = {
  name: "Name",
  createdAt: "Created At",
  startsAt: "Starts At",
  endsAt: "Ends At",
};
