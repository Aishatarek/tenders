import { describe, expect, it } from "vitest";
import { filterTenders } from "./filter-tenders";
import { DEFAULT_TENDER_QUERY, type TenderQuery } from "./query-params";
import { makeTender } from "./test-fixtures";

const tenders = [
  makeTender({
    id: "A",
    title: { ar: "توريد أجهزة حاسب آلي", en: "Supply of Computers" },
    category: "it",
    status: "open",
    region: "riyadh",
  }),
  makeTender({
    id: "B",
    title: { ar: "إنشاء مدرسة ابتدائية", en: "Construction of a Primary School" },
    category: "construction",
    status: "closed",
    region: "asir",
  }),
  makeTender({
    id: "C",
    title: { ar: "صيانة مستشفى", en: "Hospital maintenance" },
    category: "maintenance",
    status: "open",
    region: "asir",
  }),
];

const ids = (query: Partial<TenderQuery>, locale: "ar" | "en" = "en", saved: string[] = []) =>
  filterTenders(tenders, { ...DEFAULT_TENDER_QUERY, ...query }, {
    locale,
    savedIds: new Set(saved),
  }).map((t) => t.id);

describe("filterTenders", () => {
  it("returns everything when no filter is set", () => {
    expect(ids({})).toEqual(["A", "B", "C"]);
  });

  it("searches case-insensitively", () => {
    expect(ids({ search: "COMPUTERS" })).toEqual(["A"]);
    expect(ids({ search: "primary school" })).toEqual(["B"]);
  });

  it("handles leading, trailing and repeated whitespace", () => {
    expect(ids({ search: "   supply    of   " })).toEqual(["A"]);
    expect(ids({ search: "   " })).toEqual(["A", "B", "C"]);
  });

  it("requires every term to match", () => {
    expect(ids({ search: "school computers" })).toEqual([]);
  });

  it("searches only the active language", () => {
    expect(ids({ search: "مدرسة" }, "en")).toEqual([]);
    expect(ids({ search: "مدرسة" }, "ar")).toEqual(["B"]);
    expect(ids({ search: "school" }, "ar")).toEqual([]);
  });

  it("unifies Arabic spelling variants and diacritics", () => {
    expect(ids({ search: "انشاء" }, "ar")).toEqual(["B"]); // إ vs ا
    expect(ids({ search: "مَدْرَسَة" }, "ar")).toEqual(["B"]); // tashkeel
    expect(ids({ search: "مستشفي" }, "ar")).toEqual(["C"]); // ى vs ي
  });

  it("combines all filters with AND", () => {
    expect(ids({ region: "asir", status: "open" })).toEqual(["C"]);
    expect(ids({ region: "asir", status: "open", category: "it" })).toEqual([]);
    expect(ids({ region: "asir", search: "hospital" })).toEqual(["C"]);
  });

  it("filters to saved tenders only", () => {
    expect(ids({ savedOnly: true }, "en", ["B", "Z"])).toEqual(["B"]);
    expect(ids({ savedOnly: true }, "en", [])).toEqual([]);
  });
});
