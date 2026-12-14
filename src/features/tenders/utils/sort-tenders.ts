import { parseIsoDate } from "@/lib/dates";
import type { Tender } from "../types/tender";
import type { SortOrder } from "./query-params";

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
      return (
        (a.time - b.time) * direction ||
        a.tender.id.localeCompare(b.tender.id)
      );
    })
    .map(({ tender }) => tender);
}
