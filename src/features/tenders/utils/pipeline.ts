import type { Locale } from "@/i18n/config";
import { parseIsoDate } from "@/lib/dates";
import {
  TENDER_CATEGORIES,
  TENDER_STATUSES,
  type Tender,
  type TenderCategory,
  type TenderStatus,
} from "@/features/tenders/types";
import { paginate, type Page } from "@/lib/pagination";
import type { SortOrder, TenderQuery } from "./query-params";

/*
 * The tenders data pipeline: filter -> sort -> (category stats) -> paginate.
 * Everything the page shows (list, pagination, chart) derives from
 * `processTenders`, so the views can never disagree.
 */

// ---------------------------------------------------------------- search text

const ARABIC_MARKS = /[ً-ٰٟـ]/g; // tashkeel, dagger alef, tatweel
const ARABIC_INDIC_DIGITS = /[٠-٩]/g;
const WHITESPACE = /\s+/g;

/**
 * Canonical form used on both sides of a search comparison: case-folded,
 * whitespace-collapsed, and with common Arabic spelling variants unified
 * (alef forms, yaa/alef maqsura, taa marbuta, diacritics, Arabic-Indic digits).
 */
export function normalizeSearchText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(ARABIC_MARKS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(ARABIC_INDIC_DIGITS, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(WHITESPACE, " ")
    .trim();
}

function tokenizeSearch(text: string): string[] {
  const normalized = normalizeSearchText(text);
  return normalized === "" ? [] : normalized.split(" ");
}

// -------------------------------------------------------------------- filter

export interface FilterContext {
  locale: Locale;
  savedIds: ReadonlySet<string>;
}

/**
 * Applies search, category, status, region and saved-only filters.
 * Search looks at the title in the active language only; every
 * whitespace-separated term must appear in it.
 */
export function filterTenders(
  tenders: readonly Tender[],
  query: TenderQuery,
  { locale, savedIds }: FilterContext,
): Tender[] {
  const terms = tokenizeSearch(query.search);

  return tenders.filter((tender) => {
    if (query.category && tender.category !== query.category) return false;
    if (query.status && tender.status !== query.status) return false;
    if (query.region && tender.region !== query.region) return false;
    if (query.savedOnly && !savedIds.has(tender.id)) return false;

    if (terms.length > 0) {
      const title = normalizeSearchText(tender.title[locale]);
      return terms.every((term) => title.includes(term));
    }
    return true;
  });
}

// ---------------------------------------------------------------------- sort

/**
 * Returns a new array sorted by deadline. Tenders with a missing or invalid
 * deadline always go last, and ties fall back to the id for a stable order.
 */
export function sortTendersByDeadline(
  tenders: readonly Tender[],
  order: SortOrder,
): Tender[] {
  const direction = order === "deadline_asc" ? 1 : -1;

  return tenders
    .map((tender) => ({ tender, time: parseIsoDate(tender.deadline) }))
    .sort((a, b) => {
      if (a.time === null || b.time === null) {
        if (a.time === b.time) return a.tender.id.localeCompare(b.tender.id);
        return a.time === null ? 1 : -1;
      }
      return (a.time - b.time) * direction || a.tender.id.localeCompare(b.tender.id);
    })
    .map(({ tender }) => tender);
}

// ------------------------------------------------------------ category stats

export interface CategoryCount {
  category: TenderCategory;
  count: number;
}

/** Counts tenders per category, in a stable order that includes empty categories. */
export function countByCategory(tenders: readonly Tender[]): CategoryCount[] {
  const counts = new Map<TenderCategory, number>(
    TENDER_CATEGORIES.map((category) => [category, 0]),
  );
  for (const tender of tenders) {
    counts.set(tender.category, (counts.get(tender.category) ?? 0) + 1);
  }
  return TENDER_CATEGORIES.map((category) => ({
    category,
    count: counts.get(category) ?? 0,
  }));
}

export interface StatusCount {
  status: TenderStatus;
  count: number;
}

/** Counts tenders per status, in a stable order that includes empty statuses. */
export function countByStatus(tenders: readonly Tender[]): StatusCount[] {
  return TENDER_STATUSES.map((status) => ({
    status,
    count: tenders.filter((tender) => tender.status === status).length,
  }));
}

// ------------------------------------------------------------------- summary

export interface TenderSummary {
  total: number;
  open: number;
  closingSoon: number;
  /** Distinct regions among the tenders. */
  regions: number;
}

export function summarizeTenders(tenders: readonly Tender[]): TenderSummary {
  return {
    total: tenders.length,
    open: tenders.filter((tender) => tender.status === "open").length,
    closingSoon: tenders.filter((tender) => tender.status === "closing_soon").length,
    regions: new Set(tenders.map((tender) => tender.region)).size,
  };
}

// ------------------------------------------------------------------ pipeline

export interface ProcessedTenders {
  /** Everything matching the query, sorted, before pagination. */
  filtered: Tender[];
  /** The visible slice. */
  page: Page<Tender>;
  /** Category counts over `filtered` (not just the visible page). */
  categoryCounts: CategoryCount[];
  /** Status counts over `filtered`. */
  statusCounts: StatusCount[];
  /** Headline numbers over `filtered`. */
  summary: TenderSummary;
}

export function processTenders(
  tenders: readonly Tender[],
  query: TenderQuery,
  context: FilterContext,
): ProcessedTenders {
  const filtered = sortTendersByDeadline(
    filterTenders(tenders, query, context),
    query.sort,
  );
  return {
    filtered,
    page: paginate(filtered, query.page),
    categoryCounts: countByCategory(filtered),
    statusCounts: countByStatus(filtered),
    summary: summarizeTenders(filtered),
  };
}
