import type { Tender } from "../types/tender";
import { countByCategory, type CategoryCount } from "./category-stats";
import { filterTenders, type FilterContext } from "./filter-tenders";
import { paginate, type Page } from "./paginate";
import type { TenderQuery } from "./query-params";
import { sortTendersByDeadline } from "./sort-tenders";

export interface ProcessedTenders {
  /** Everything matching the query, sorted, before pagination. */
  filtered: Tender[];
  /** The visible slice. */
  page: Page<Tender>;
  /** Category counts over `filtered` (not just the visible page). */
  categoryCounts: CategoryCount[];
}

/**
 * The single data pipeline: filter -> sort -> (stats) -> paginate.
 * Every view of the data derives from this so they can never disagree.
 */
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
  };
}
