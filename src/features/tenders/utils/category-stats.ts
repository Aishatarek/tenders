import {
  TENDER_CATEGORIES,
  type Tender,
  type TenderCategory,
} from "../types/tender";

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
