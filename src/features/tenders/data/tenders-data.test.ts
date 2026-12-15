import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
  type Tender,
} from "@/features/tenders/types";
import { parseIsoDate } from "@/lib/dates";

const tenders = JSON.parse(
  readFileSync(path.join(process.cwd(), "data", "tenders.json"), "utf-8"),
) as Tender[];

describe("data/tenders.json", () => {
  it("has 50 tenders with unique ids", () => {
    expect(tenders).toHaveLength(50);
    expect(new Set(tenders.map((tender) => tender.id)).size).toBe(50);
  });

  it("uses only known categories, statuses and regions", () => {
    for (const tender of tenders) {
      expect(TENDER_CATEGORIES).toContain(tender.category);
      expect(TENDER_STATUSES).toContain(tender.status);
      expect(TENDER_REGIONS).toContain(tender.region);
    }
  });

  it("has Arabic and English text and valid dates for every tender", () => {
    for (const tender of tenders) {
      expect(tender.title.ar.trim()).not.toBe("");
      expect(tender.title.en.trim()).not.toBe("");
      expect(parseIsoDate(tender.deadline), tender.id).not.toBeNull();
      expect(parseIsoDate(tender.publishedAt), tender.id).not.toBeNull();
    }
  });
});
