import { describe, expect, it } from "vitest";
import ar from "@/i18n/ar.json";
import en from "@/i18n/en.json";
import { translate } from "@/i18n/translate";

function leafPaths(node: unknown, prefix = ""): string[] {
  if (typeof node === "string") return [prefix];
  return Object.entries(node as Record<string, unknown>).flatMap(([key, value]) =>
    leafPaths(value, prefix ? `${prefix}.${key}` : key),
  );
}

describe("dictionaries", () => {
  it("define exactly the same keys in Arabic and English", () => {
    expect(leafPaths(ar).sort()).toEqual(leafPaths(en).sort());
  });

  it("have no empty strings", () => {
    for (const dictionary of [ar, en]) {
      for (const path of leafPaths(dictionary)) {
        const value = path
          .split(".")
          .reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], dictionary);
        expect((value as string).trim()).not.toBe("");
      }
    }
  });

  it("use the same placeholders in both languages", () => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const path of leafPaths(en)) {
      const read = (d: unknown) =>
        path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], d) as string;
      expect(placeholders(read(ar)), path).toEqual(placeholders(read(en)));
    }
  });
});

describe("translate", () => {
  it("interpolates strings and locale-formats numbers", () => {
    expect(translate("en", "results.summary", { from: 1, to: 10, total: 1234 })).toBe(
      "Showing 1–10 of 1,234",
    );
    expect(translate("ar", "results.summary", { from: 1, to: 10, total: 50 })).toContain("٥٠");
  });

  it("leaves unknown placeholders intact", () => {
    expect(translate("en", "pagination.page")).toBe("Page {page}");
  });
});
