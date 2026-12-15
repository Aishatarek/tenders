import { describe, expect, it } from "vitest";
import { TENDER_CATEGORIES, TENDER_STATUSES } from "@/features/tenders/types";
import { DEFAULT_TENDER_QUERY } from "./query-params";
import { countByCategory, countByStatus, processTenders, summarizeTenders } from "./pipeline";
import { makeTender } from "./test-fixtures";

const tenders = [
  makeTender({ id: "1", status: "open", region: "riyadh", category: "it" }),
  makeTender({ id: "2", status: "open", region: "makkah", category: "it" }),
  makeTender({ id: "3", status: "closing_soon", region: "makkah", category: "supplies" }),
  makeTender({ id: "4", status: "closed", region: "asir", category: "construction" }),
];

describe("counts", () => {
  it("counts every category, including empty ones", () => {
    const counts = countByCategory(tenders);
    expect(counts.map((item) => item.category)).toEqual([...TENDER_CATEGORIES]);
    expect(counts.find((item) => item.category === "it")?.count).toBe(2);
    expect(counts.find((item) => item.category === "healthcare")?.count).toBe(0);
  });

  it("counts every status, including empty ones", () => {
    const counts = countByStatus(tenders);
    expect(counts.map((item) => item.status)).toEqual([...TENDER_STATUSES]);
    expect(counts.find((item) => item.status === "open")?.count).toBe(2);
    expect(counts.find((item) => item.status === "awarded")?.count).toBe(0);
  });
});

describe("summarizeTenders", () => {
  it("summarizes totals, open, closing soon and distinct regions", () => {
    expect(summarizeTenders(tenders)).toEqual({ total: 4, open: 2, closingSoon: 1, regions: 3 });
  });

  it("handles an empty list", () => {
    expect(summarizeTenders([])).toEqual({ total: 0, open: 0, closingSoon: 0, regions: 0 });
  });
});

describe("processTenders", () => {
  const context = { locale: "en" as const, savedIds: new Set<string>() };

  it("filters, sorts and paginates in one pass", () => {
    const many = Array.from({ length: 25 }, (_, index) =>
      makeTender({ id: `T${String(index).padStart(2, "0")}`, deadline: `2026-02-${String((index % 28) + 1).padStart(2, "0")}` }),
    );
    const result = processTenders(many, { ...DEFAULT_TENDER_QUERY, page: 3 }, context);
    expect(result.filtered).toHaveLength(25);
    expect(result.page.items).toHaveLength(5);
    expect(result.page.totalPages).toBe(3);
  });

  it("builds charts and summary from the filtered list, not the page", () => {
    const result = processTenders(tenders, { ...DEFAULT_TENDER_QUERY, status: "open" }, context);
    expect(result.summary.total).toBe(2);
    expect(result.statusCounts.find((item) => item.status === "open")?.count).toBe(2);
    expect(result.statusCounts.find((item) => item.status === "closed")?.count).toBe(0);
  });

  it("clamps an out-of-range page", () => {
    const result = processTenders(tenders, { ...DEFAULT_TENDER_QUERY, page: 99 }, context);
    expect(result.page.page).toBe(1);
  });
});
