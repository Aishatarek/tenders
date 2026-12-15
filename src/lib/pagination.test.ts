import { describe, expect, it } from "vitest";
import { getPageInfo, getPageWindow, paginate } from "./pagination";

describe("getPageInfo", () => {
  it("computes the range for a middle page", () => {
    expect(getPageInfo(45, 2)).toMatchObject({
      page: 2,
      totalPages: 5,
      firstItem: 11,
      lastItem: 20,
    });
  });

  it("handles a short last page", () => {
    expect(getPageInfo(45, 5)).toMatchObject({ firstItem: 41, lastItem: 45 });
  });

  it("clamps the requested page into range", () => {
    expect(getPageInfo(45, 99).page).toBe(5);
    expect(getPageInfo(45, 0).page).toBe(1);
    expect(getPageInfo(45, Number.NaN).page).toBe(1);
  });

  it("reports an empty list as one empty page", () => {
    expect(getPageInfo(0, 1)).toMatchObject({ totalPages: 1, firstItem: 0, lastItem: 0 });
  });
});

describe("paginate", () => {
  const items = Array.from({ length: 25 }, (_, index) => index);

  it("slices the requested page", () => {
    expect(paginate(items, 1).items).toEqual(items.slice(0, 10));
    expect(paginate(items, 3).items).toEqual(items.slice(20));
  });

  it("supports a custom page size", () => {
    expect(paginate(items, 2, 5).items).toEqual([5, 6, 7, 8, 9]);
  });
});

describe("getPageWindow", () => {
  it("lists every page when there are few", () => {
    expect(getPageWindow(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("adds ellipses around the current page", () => {
    expect(getPageWindow(5, 10)).toEqual([1, "start-ellipsis", 4, 5, 6, "end-ellipsis", 10]);
  });

  it("only adds the end ellipsis near the start", () => {
    expect(getPageWindow(1, 10)).toEqual([1, 2, "end-ellipsis", 10]);
  });

  it("only adds the start ellipsis near the end", () => {
    expect(getPageWindow(10, 10)).toEqual([1, "start-ellipsis", 9, 10]);
  });
});
