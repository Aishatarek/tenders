import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseTenders } from "@/features/tenders/services/server";
import { DEFAULT_TENDER_QUERY } from "./query-params";
import { processTenders } from "./pipeline";

const tenders = parseTenders(
  JSON.parse(readFileSync(path.join(process.cwd(), "data", "tenders.json"), "utf-8")),
);
const context = { locale: "en", savedIds: new Set<string>() } as const;

describe("processTenders (against the real dataset)", () => {
  it("loads all 50 tenders and paginates to 10", () => {
    const result = processTenders(tenders, DEFAULT_TENDER_QUERY, context);
    expect(tenders).toHaveLength(50);
    expect(result.filtered).toHaveLength(50);
    expect(result.page.items).toHaveLength(10);
    expect(result.page.totalPages).toBe(5);
  });

  it("builds chart counts from the filtered set, not the visible page", () => {
    const query = { ...DEFAULT_TENDER_QUERY, status: "open" as const };
    const result = processTenders(tenders, query, context);
    const chartTotal = result.categoryCounts.reduce((sum, c) => sum + c.count, 0);
    expect(result.filtered).toHaveLength(28);
    expect(chartTotal).toBe(28);
    expect(result.page.items.length).toBeLessThan(chartTotal);
  });

  it("filters before paginating, so page 1 is full when enough match", () => {
    const query = { ...DEFAULT_TENDER_QUERY, region: "eastern" as const };
    const result = processTenders(tenders, query, context);
    expect(result.filtered.every((t) => t.region === "eastern")).toBe(true);
    expect(result.page.totalItems).toBe(10);
    expect(result.page.totalPages).toBe(1);
  });

  it("sorts by deadline before slicing the page", () => {
    const asc = processTenders(tenders, DEFAULT_TENDER_QUERY, context);
    const desc = processTenders(tenders, { ...DEFAULT_TENDER_QUERY, sort: "deadline_desc" }, context);
    const deadlines = (r: typeof asc) => r.filtered.map((t) => t.deadline);
    expect(deadlines(asc)).toEqual([...deadlines(asc)].sort());
    expect(deadlines(desc)).toEqual([...deadlines(asc)].sort().reverse());
    expect(asc.page.items[0].deadline).toBe(asc.filtered[0].deadline);
  });

  it("clamps an out-of-range page", () => {
    const result = processTenders(tenders, { ...DEFAULT_TENDER_QUERY, page: 99 }, context);
    expect(result.page.page).toBe(5);
    expect(result.page.items).toHaveLength(10);
  });
});
