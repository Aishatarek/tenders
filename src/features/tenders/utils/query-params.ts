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

export const MAX_SEARCH_LENGTH = 100;

const UNSAFE_SEARCH_CHARS = /[\p{Cc}\p{Cf}<>]/gu;

export function cleanSearchText(raw: string): string {
  const cleaned = raw.replace(/\s+/g, " ").replace(UNSAFE_SEARCH_CHARS, "").trim();
  return Array.from(cleaned).slice(0, MAX_SEARCH_LENGTH).join("").trim();
}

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

export function parseTenderQuery(params: ParamsReader): TenderQuery {
  return {
    search: cleanSearchText(params.get("q") ?? ""),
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

export function serializeTenderQuery(query: TenderQuery): string {
  const params = new URLSearchParams();
  const search = cleanSearchText(query.search);
  if (search) params.set("q", search);
  if (query.category) params.set("category", query.category);
  if (query.status) params.set("status", query.status);
  if (query.region) params.set("region", query.region);
  if (query.sort !== DEFAULT_TENDER_QUERY.sort) params.set("sort", query.sort);
  if (query.savedOnly) params.set("saved", "1");
  if (query.page > 1) params.set("page", String(query.page));
  return params.toString();
}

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
