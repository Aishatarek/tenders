import { describe, expect, it } from "vitest";
import { PAGE_SIZE, getPageInfo, getPageWindow, paginate } from "./pagination";

const items = Array.from({ length: 25 }, (_, i) => i + 1);

describe("paginate", () => {
  it("uses 10 items per page", () => {
    expect(PAGE_SIZE).toBe(10);
    const page = paginate(items, 1);
    expect(page.items).toHaveLength(10);
    expect(page.totalPages).toBe(3);
    expect([page.firstItem, page.lastItem]).toEqual([1, 10]);
  });

  it("returns the remainder on the last page", () => {
    const page = paginate(items, 3);
    expect(page.items).toEqual([21, 22, 23, 24, 25]);
    expect([page.firstItem, page.lastItem]).toEqual([21, 25]);
  });

  it("computes total pages dynamically", () => {
    expect(paginate(items.slice(0, 10), 1).totalPages).toBe(1);
    expect(paginate(items.slice(0, 11), 1).totalPages).toBe(2);
  });

  it.each([0, -5, NaN, Infinity, 1.9])("clamps invalid page %s", (requested) => {
    const page = paginate(items, requested);
    expect(page.page).toBeGreaterThanOrEqual(1);
    expect(page.page).toBeLessThanOrEqual(page.totalPages);
  });

  it("clamps a too-large page to the last page", () => {
    expect(paginate(items, 99).page).toBe(3);
  });

  it("handles an empty list", () => {
    const page = paginate([], 4);
    expect(page).toMatchObject({ items: [], page: 1, totalPages: 1, totalItems: 0, firstItem: 0, lastItem: 0 });
  });
});

describe("getPageWindow", () => {
  it("lists every page when there are few", () => {
    expect(getPageWindow(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(getPageWindow(1, 1)).toEqual([1]);
  });

  it("collapses distant pages with ellipses", () => {
    expect(getPageWindow(1, 12)).toEqual([1, 2, "end-ellipsis", 12]);
    expect(getPageWindow(6, 12)).toEqual([1, "start-ellipsis", 5, 6, 7, "end-ellipsis", 12]);
    expect(getPageWindow(12, 12)).toEqual([1, "start-ellipsis", 11, 12]);
  });
});

describe("getPageInfo", () => {
  it("clamps the page and reports the item range", () => {
    expect(getPageInfo(25, 99)).toMatchObject({ page: 3, totalPages: 3, firstItem: 21, lastItem: 25 });
    expect(getPageInfo(25, 0)).toMatchObject({ page: 1, firstItem: 1, lastItem: 10 });
    expect(getPageInfo(25, Number.NaN).page).toBe(1);
  });

  it("handles an empty list and custom page sizes", () => {
    expect(getPageInfo(0, 4)).toMatchObject({ page: 1, totalPages: 1, firstItem: 0, lastItem: 0 });
    expect(getPageInfo(25, 2, 5)).toMatchObject({ totalPages: 5, firstItem: 6, lastItem: 10 });
  });
});
