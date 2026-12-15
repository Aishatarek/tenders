import { describe, expect, it } from "vitest";
import {
  DEFAULT_TENDER_QUERY,
  MAX_SEARCH_LENGTH,
  applyQueryPatch,
  cleanSearchText,
  hasActiveFilters,
  parseTenderQuery,
  serializeTenderQuery,
} from "./query-params";

const parse = (search: string) => parseTenderQuery(new URLSearchParams(search));

describe("parseTenderQuery", () => {
  it("returns the defaults for an empty URL", () => {
    expect(parse("")).toEqual(DEFAULT_TENDER_QUERY);
  });

  it("reads every supported parameter", () => {
    expect(
      parse("q=school&category=construction&status=open&region=makkah&sort=deadline_desc&page=3"),
    ).toEqual({
      search: "school",
      category: "construction",
      status: "open",
      region: "makkah",
      sort: "deadline_desc",
      page: 3,
    });
  });

  it("falls back to defaults for unknown or malformed values", () => {
    const query = parse("category=nope&status=x&region=y&sort=z&page=-2");
    expect(query).toEqual(DEFAULT_TENDER_QUERY);
    expect(parse("page=abc").page).toBe(1);
    expect(parse("page=1.5").page).toBe(1);
    expect(parse("page=0").page).toBe(1);
  });

  it("strips markup characters from the search text", () => {
    expect(parse("q=%3Cscript%3Ealert(1)%3C%2Fscript%3E").search).not.toMatch(/[<>]/);
  });
});

describe("cleanSearchText", () => {
  it("collapses whitespace and removes control characters", () => {
    expect(cleanSearchText("  a \n\t b\u0000 ")).toBe("a b");
  });

  it("caps the length", () => {
    expect(cleanSearchText("x".repeat(MAX_SEARCH_LENGTH + 50))).toHaveLength(MAX_SEARCH_LENGTH);
  });
});

describe("serializeTenderQuery", () => {
  it("omits default values", () => {
    expect(serializeTenderQuery(DEFAULT_TENDER_QUERY)).toBe("");
  });

  it("round-trips a full query", () => {
    const query = {
      search: "مدرسة",
      category: "construction" as const,
      status: "closed" as const,
      region: "asir" as const,
      sort: "deadline_desc" as const,
      page: 2,
    };
    expect(parse(serializeTenderQuery(query))).toEqual(query);
  });
});

describe("applyQueryPatch", () => {
  it("resets to page 1 when a filter changes", () => {
    const next = applyQueryPatch({ ...DEFAULT_TENDER_QUERY, page: 4 }, { status: "open" });
    expect(next).toMatchObject({ status: "open", page: 1 });
  });

  it("keeps an explicit page", () => {
    expect(applyQueryPatch(DEFAULT_TENDER_QUERY, { page: 5 }).page).toBe(5);
  });
});

describe("hasActiveFilters", () => {
  it("is false for the defaults and for sort or page only", () => {
    expect(hasActiveFilters(DEFAULT_TENDER_QUERY)).toBe(false);
    expect(hasActiveFilters({ ...DEFAULT_TENDER_QUERY, sort: "deadline_desc", page: 2 })).toBe(false);
  });

  it("is true when anything filters the list", () => {
    expect(hasActiveFilters({ ...DEFAULT_TENDER_QUERY, search: "a" })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_TENDER_QUERY, region: "asir" })).toBe(true);
  });
});

describe("removed parameters", () => {
  it("ignores ?saved=1 because saved tenders have their own page", () => {
    expect(parse("saved=1")).toEqual(DEFAULT_TENDER_QUERY);
  });
});
