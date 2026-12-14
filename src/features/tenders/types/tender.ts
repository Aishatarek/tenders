import type { Locale } from "@/i18n/config";

export const TENDER_CATEGORIES = [
  "it",
  "construction",
  "healthcare",
  "consulting",
  "maintenance",
  "supplies",
] as const;

export const TENDER_STATUSES = [
  "open",
  "closing_soon",
  "closed",
  "awarded",
] as const;

export const TENDER_REGIONS = [
  "riyadh",
  "makkah",
  "madinah",
  "eastern",
  "qassim",
  "asir",
] as const;

export type TenderCategory = (typeof TENDER_CATEGORIES)[number];
export type TenderStatus = (typeof TENDER_STATUSES)[number];
export type TenderRegion = (typeof TENDER_REGIONS)[number];

export type LocalizedText = Record<Locale, string>;

export interface Tender {
  id: string;
  title: LocalizedText;
  agency: LocalizedText;
  category: TenderCategory;
  region: TenderRegion;
  status: TenderStatus;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  /** ISO date (YYYY-MM-DD). */
  deadline: string;
  estimatedValue: number;
  /** ISO 4217 currency code. */
  currency: string;
  description: LocalizedText;
}

export interface TendersResponse {
  data: Tender[];
  meta: { total: number };
}

export interface ApiErrorResponse {
  error: { code: string; message: string };
}
