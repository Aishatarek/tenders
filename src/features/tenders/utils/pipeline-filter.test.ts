import { describe, expect, it } from "vitest";
import { DEFAULT_TENDER_QUERY, type TenderQuery } from "./query-params";
import { filterTenders, normalizeSearchText } from "./pipeline";
import { makeTender } from "./test-fixtures";

const tenders = [
  makeTender({ id: "A", title: { ar: "توريد أجهزة حاسب", en: "Computer supply" } }),
  makeTender({
    id: "B",
    category: "construction",
    status: "closed",
    region: "makkah",
    title: { ar: "إنشاء مدرسة", en: "School construction" },
  }),
  makeTender({
    id: "C",
    category: "healthcare",
    region: "makkah",
    title: { ar: "خدمات صحية", en: "Health services" },
  }),
];

const query = (patch: Partial<TenderQuery>): TenderQuery => ({ ...DEFAULT_TENDER_QUERY, ...patch });
const context = { locale: "en" as const, savedIds: new Set<string>() };
const ids = (list: readonly { id: string }[]) => list.map((tender) => tender.id);

describe("normalizeSearchText", () => {
  it("folds Arabic letter variants, diacritics and digits", () => {
    expect(normalizeSearchText("أَحمد")).toBe("احمد");
    expect(normalizeSearchText("مدرسة")).toBe(normalizeSearchText("مدرسه"));
    expect(normalizeSearchText("٢٠٢٦")).toBe("2026");
  });

  it("lowercases and collapses whitespace", () => {
    expect(normalizeSearchText("  Hello   WORLD ")).toBe("hello world");
  });
});

describe("filterTenders", () => {
  it("returns everything for the default query", () => {
    expect(ids(filterTenders(tenders, DEFAULT_TENDER_QUERY, context))).toEqual(["A", "B", "C"]);
  });

  it("searches the title in the current language only", () => {
    expect(ids(filterTenders(tenders, query({ search: "school" }), context))).toEqual(["B"]);
    expect(ids(filterTenders(tenders, query({ search: "مدرسة" }), context))).toEqual([]);
    expect(
      ids(filterTenders(tenders, query({ search: "مدرسة" }), { ...context, locale: "ar" })),
    ).toEqual(["B"]);
  });

  it("requires every search word to match", () => {
    expect(ids(filterTenders(tenders, query({ search: "computer supply" }), context))).toEqual(["A"]);
    expect(ids(filterTenders(tenders, query({ search: "computer school" }), context))).toEqual([]);
  });

  it("combines category, status and region filters", () => {
    expect(ids(filterTenders(tenders, query({ region: "makkah" }), context))).toEqual(["B", "C"]);
    expect(
      ids(filterTenders(tenders, query({ region: "makkah", status: "closed" }), context)),
    ).toEqual(["B"]);
    expect(ids(filterTenders(tenders, query({ category: "healthcare" }), context))).toEqual(["C"]);
  });

  it("keeps only saved tenders when asked", () => {
    const saved = { ...context, savedIds: new Set(["C"]), onlySaved: true };
    expect(ids(filterTenders(tenders, DEFAULT_TENDER_QUERY, saved))).toEqual(["C"]);
  });
});
