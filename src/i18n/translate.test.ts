import { describe, expect, it } from "vitest";
import ar from "./ar.json";
import en from "./en.json";
import { translate, type TranslationKey } from "./translate";

function leafKeys(node: unknown, prefix = ""): string[] {
  if (typeof node !== "object" || node === null) return [prefix];
  return Object.entries(node).flatMap(([key, value]) => leafKeys(value, prefix ? `${prefix}.${key}` : key));
}

describe("dictionaries", () => {
  it("have exactly the same keys", () => {
    expect(leafKeys(ar).sort()).toEqual(leafKeys(en).sort());
  });

  it("have no empty strings", () => {
    for (const key of leafKeys(en)) {
      const read = (dict: unknown) => key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], dict);
      expect(read(en), key).not.toBe("");
      expect(read(ar), key).not.toBe("");
    }
  });
});

describe("translate", () => {
  it("returns the text for the locale", () => {
    expect(translate("en", "brand.name")).toBe(en.brand.name);
    expect(translate("ar", "brand.name")).toBe(ar.brand.name);
  });

  it("returns the key when it is missing", () => {
    expect(translate("en", "does.not.exist" as TranslationKey)).toBe("does.not.exist");
  });

  it("fills placeholders and formats numbers for the locale", () => {
    const key = "chart.tooltipCount" as TranslationKey;
    expect(translate("en", key, { count: 1200 })).toContain("1,200");
    expect(translate("ar", key, { count: 1200 })).toMatch(/[٠-٩]/);
  });

  it("leaves unknown placeholders untouched", () => {
    expect(translate("en", "chart.tooltipCount" as TranslationKey, {})).toContain("{count}");
  });
});
