import type { Locale } from "@/i18n/config";
import type { Tender } from "../types/tender";
import type { TenderQuery } from "./query-params";
import { normalizeSearchText, tokenizeSearch } from "./search-text";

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
