import { describe, expect, it } from "vitest";
import {
  DEFAULT_TENDER_QUERY,
  applyQueryPatch,
  hasActiveFilters,
  parseTenderQuery,
  serializeTenderQuery,
} from "./query-params";

const parse = (qs: string) => parseTenderQuery(new URLSearchParams(qs));

describe("parseTenderQuery", () => {
  it("returns defaults for empty params", () => {
    expect(parse("")).toEqual(DEFAULT_TENDER_QUERY);
  });

  it("reads every supported param", () => {
    expect(
      parse("q=school&category=construction&status=open&region=asir&sort=deadline_desc&saved=1&page=3"),
    ).toEqual({
      search: "school",
      category: "construction",
      status: "open",
      region: "asir",
      sort: "deadline_desc",
      savedOnly: true,
      page: 3,
    });
  });

  it("ignores unknown enum values", () => {
    const query = parse("category=nope&status=&region=mars&sort=random&saved=yes");
    expect(query).toEqual(DEFAULT_TENDER_QUERY);
  });

  it.each(["0", "-2", "abc", "1.5", "", "1e3", "99999999999999999999"])(
    "treats page=%j as page 1",
    (page) => {
      expect(parse(`page=${page}`).page).toBe(1);
    },
  );

  it("trims the search term", () => {
    expect(parse("q=%20%20school%20%20").search).toBe("school");
  });
});

describe("serializeTenderQuery", () => {
  it("omits defaults", () => {
    expect(serializeTenderQuery(DEFAULT_TENDER_QUERY)).toBe("");
  });

  it("round-trips a full query", () => {
    const qs = "q=%D9%85%D8%AF%D8%B1%D8%B3%D8%A9&category=it&status=awarded&region=makkah&sort=deadline_desc&saved=1&page=2";
    expect(serializeTenderQuery(parse(qs))).toBe(qs);
  });
});

describe("applyQueryPatch", () => {
  const base = { ...DEFAULT_TENDER_QUERY, page: 4, category: "it" as const };

  it("resets to page 1 when a filter changes", () => {
    expect(applyQueryPatch(base, { status: "open" }).page).toBe(1);
    expect(applyQueryPatch(base, { search: "x" }).page).toBe(1);
    expect(applyQueryPatch(base, { sort: "deadline_desc" }).page).toBe(1);
  });

  it("keeps an explicit page change", () => {
    expect(applyQueryPatch(base, { page: 2 }).page).toBe(2);
  });
});

describe("hasActiveFilters", () => {
  it("ignores sort and page", () => {
    expect(
      hasActiveFilters({ ...DEFAULT_TENDER_QUERY, sort: "deadline_desc", page: 3 }),
    ).toBe(false);
  });

  it("detects each filter", () => {
    expect(hasActiveFilters({ ...DEFAULT_TENDER_QUERY, search: "a" })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_TENDER_QUERY, region: "asir" })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_TENDER_QUERY, savedOnly: true })).toBe(true);
  });
});
