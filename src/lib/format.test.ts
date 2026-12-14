import { describe, expect, it } from "vitest";
import { EMPTY_VALUE, formatCurrency, formatDate, formatNumber } from "@/lib/format";

describe("formatNumber", () => {
  it("formats per locale", () => {
    expect(formatNumber(1234567, "en")).toBe("1,234,567");
    expect(formatNumber(1234567, "ar")).toMatch(/^[٠-٩٬٫,٬]+$/);
  });

  it.each([null, undefined, NaN, Infinity])("returns the placeholder for %s", (value) => {
    expect(formatNumber(value, "en")).toBe(EMPTY_VALUE);
  });
});

describe("formatCurrency", () => {
  it("formats SAR with Intl", () => {
    // Intl separates the code and amount with a no-break space (U+00A0).
    expect(formatCurrency(14645000, "SAR", "en")).toBe("SAR\u00a014,645,000");
    const arabic = formatCurrency(14645000, "SAR", "ar");
    expect(arabic).toContain("١٤٬٦٤٥٬٠٠٠");
    expect(arabic).toMatch(/ر\.س|SAR/);
  });

  it("degrades gracefully", () => {
    expect(formatCurrency(null, "SAR", "en")).toBe(EMPTY_VALUE);
    expect(formatCurrency(10, "NOT-A-CODE", "en")).toBe("10");
    expect(formatCurrency(10, undefined, "en")).toBe("10");
  });
});

describe("formatDate", () => {
  it("formats the calendar date without time-zone drift", () => {
    expect(formatDate("2026-11-22", "en")).toBe("Nov 22, 2026");
    expect(formatDate("2026-01-01", "en")).toBe("Jan 1, 2026");
  });

  it("uses the Gregorian calendar in Arabic", () => {
    const text = formatDate("2026-11-22", "ar");
    expect(text).toContain("٢٠٢٦");
    expect(text).toContain("٢٢");
  });

  it.each([null, undefined, "", "garbage", "2026-02-31", "2026-13-01"])(
    "returns the placeholder for %j",
    (value) => {
      expect(formatDate(value, "en")).toBe(EMPTY_VALUE);
    },
  );
});
