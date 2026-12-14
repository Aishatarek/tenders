import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { LOCALES } from "@/i18n/config";
import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
  type LocalizedText,
  type Tender,
} from "@/features/tenders/types";

/*
 * Server-only: loads the tenders dataset for `GET /api/tenders`.
 * Never import this from client code.
 */

const TENDERS_FILE = path.join(process.cwd(), "data", "tenders.json");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(options: readonly T[], value: unknown): value is T {
  return typeof value === "string" && (options as readonly string[]).includes(value);
}

function isLocalizedText(value: unknown): value is LocalizedText {
  return isRecord(value) && LOCALES.every((locale) => typeof value[locale] === "string");
}

function isTender(value: unknown): value is Tender {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    isLocalizedText(value.title) &&
    isLocalizedText(value.agency) &&
    isLocalizedText(value.description) &&
    isOneOf(TENDER_CATEGORIES, value.category) &&
    isOneOf(TENDER_REGIONS, value.region) &&
    isOneOf(TENDER_STATUSES, value.status) &&
    typeof value.publishedAt === "string" &&
    typeof value.deadline === "string" &&
    typeof value.estimatedValue === "number" &&
    typeof value.currency === "string"
  );
}

/** Narrows untrusted JSON to `Tender[]`, throwing when any record is malformed. */
export function parseTenders(raw: unknown): Tender[] {
  if (!Array.isArray(raw)) throw new Error("Tenders data must be an array.");
  const invalidIndex = raw.findIndex((item) => !isTender(item));
  if (invalidIndex !== -1) throw new Error(`Tender at index ${invalidIndex} is malformed.`);
  return raw as Tender[];
}

export async function readTenders(): Promise<Tender[]> {
  const contents = await readFile(TENDERS_FILE, "utf-8");
  return parseTenders(JSON.parse(contents));
}

/**
 * Cached read for Server Components, so pages can render tenders into the
 * HTML (SEO) without hitting the disk on every request.
 */
export async function getTenders(): Promise<Tender[]> {
  "use cache";
  cacheLife("minutes");
  return readTenders();
}
