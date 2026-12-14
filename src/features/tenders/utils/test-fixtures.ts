import type { Tender } from "@/features/tenders/types";

export function makeTender(overrides: Partial<Tender> & { id: string }): Tender {
  return {
    title: { ar: "عنوان", en: "Title" },
    agency: { ar: "جهة", en: "Agency" },
    category: "it",
    region: "riyadh",
    status: "open",
    publishedAt: "2026-01-01",
    deadline: "2026-06-01",
    estimatedValue: 1000,
    currency: "SAR",
    description: { ar: "وصف", en: "Description" },
    ...overrides,
  };
}
