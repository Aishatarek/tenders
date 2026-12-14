import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
  type TenderCategory,
  type TenderRegion,
  type TenderStatus,
} from "@/features/tenders/types";

export const SORT_ORDERS = ["deadline_asc", "deadline_desc"] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

export interface TenderQuery {
  search: string;
  category: TenderCategory | null;
  status: TenderStatus | null;
  region: TenderRegion | null;
  sort: SortOrder;
  savedOnly: boolean;
  /** 1-based page number; clamped to the real range by `paginate`. */
  page: number;
}

export const DEFAULT_TENDER_QUERY: TenderQuery = {
  search: "",
  category: null,
  status: null,
  region: null,
  sort: "deadline_asc",
  savedOnly: false,
  page: 1,
};

/** The subset of `URLSearchParams` we read, so Next's read-only variant fits. */
type ParamsReader = Pick<URLSearchParams, "get">;

export function parseOption<T extends string>(
  options: readonly T[],
  value: string | null,
): T | null {
  return options.find((option) => option === value) ?? null;
}

function parsePage(value: string | null): number {
  if (value === null || !/^\d+$/.test(value)) return 1;
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
}

/** Reads a query from URL params; unknown or malformed values fall back to defaults. */
export function parseTenderQuery(params: ParamsReader): TenderQuery {
  return {
    search: (params.get("q") ?? "").trim(),
    category: parseOption(TENDER_CATEGORIES, params.get("category")),
    status: parseOption(TENDER_STATUSES, params.get("status")),
    region: parseOption(TENDER_REGIONS, params.get("region")),
    sort:
      parseOption(SORT_ORDERS, params.get("sort")) ??
      DEFAULT_TENDER_QUERY.sort,
    savedOnly: params.get("saved") === "1",
    page: parsePage(params.get("page")),
  };
}

/** Serialises a query, omitting defaults so URLs stay short and canonical. */
export function serializeTenderQuery(query: TenderQuery): string {
  const params = new URLSearchParams();
  const search = query.search.trim();
  if (search) params.set("q", search);
  if (query.category) params.set("category", query.category);
  if (query.status) params.set("status", query.status);
  if (query.region) params.set("region", query.region);
  if (query.sort !== DEFAULT_TENDER_QUERY.sort) params.set("sort", query.sort);
  if (query.savedOnly) params.set("saved", "1");
  if (query.page > 1) params.set("page", String(query.page));
  return params.toString();
}

/**
 * Applies a change to a query. Any change other than to `page` itself
 * sends the user back to the first page.
 */
export function applyQueryPatch(
  query: TenderQuery,
  patch: Partial<TenderQuery>,
): TenderQuery {
  return { ...query, page: 1, ...patch };
}

export function hasActiveFilters(query: TenderQuery): boolean {
  return (
    query.search !== "" ||
    query.category !== null ||
    query.status !== null ||
    query.region !== null ||
    query.savedOnly
  );
}
