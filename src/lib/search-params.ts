import type {
  PreorderListQuery,
  SortDirection,
  SortField,
  StatusFilter,
} from "@/types/preorder";

const STATUS_VALUES: StatusFilter[] = ["all", "active", "inactive"];
const SORT_FIELD_VALUES: SortField[] = [
  "name",
  "createdAt",
  "startsAt",
  "endsAt",
];
const SORT_DIRECTION_VALUES: SortDirection[] = ["asc", "desc"];

export const DEFAULT_PAGE_SIZE = 8;

type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Parses raw Next.js `searchParams` into a validated, fully-defaulted query
 * object. Anything missing or invalid silently falls back to a sane
 * default so the list page never crashes on a malformed URL.
 */
export function parsePreorderListQuery(
  searchParams: RawSearchParams,
): PreorderListQuery {
  const statusRaw = first(searchParams.status);
  const status: StatusFilter = STATUS_VALUES.includes(statusRaw as StatusFilter)
    ? (statusRaw as StatusFilter)
    : "all";

  const sortFieldRaw = first(searchParams.sort);
  const sortField: SortField = SORT_FIELD_VALUES.includes(
    sortFieldRaw as SortField,
  )
    ? (sortFieldRaw as SortField)
    : "createdAt";

  const sortDirectionRaw = first(searchParams.dir);
  const sortDirection: SortDirection = SORT_DIRECTION_VALUES.includes(
    sortDirectionRaw as SortDirection,
  )
    ? (sortDirectionRaw as SortDirection)
    : "desc";

  const pageRaw = Number(first(searchParams.page));
  const page =
    Number.isFinite(pageRaw) && pageRaw > 0 ? Math.floor(pageRaw) : 1;

  const pageSizeRaw = Number(first(searchParams.pageSize));
  const pageSize =
    Number.isFinite(pageSizeRaw) && pageSizeRaw > 0
      ? Math.floor(pageSizeRaw)
      : DEFAULT_PAGE_SIZE;

  // Cap length defensively — this only ever feeds a `contains` filter, but
  // there's no reason to accept an unbounded string from the URL.
  const search = (first(searchParams.search) ?? "").trim().slice(0, 200);

  return { status, sortField, sortDirection, page, pageSize, search };
}
