import "server-only";
import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Tender, TendersResponse } from "@/features/tenders/types";

const TENDERS_FILE = path.join(process.cwd(), "data", "tenders.json");

export async function readTenders(): Promise<Tender[]> {
  "use cache";
  cacheLife("minutes");
  const contents = await readFile(TENDERS_FILE, "utf-8");
  return JSON.parse(contents) as Tender[];
}

function apiOrigin(): string {
  if (process.env.API_ORIGIN) return process.env.API_ORIGIN.replace(/\/+$/, "");
  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export async function getTenders(): Promise<Tender[]> {
  const response = await fetch(`${apiOrigin()}/api/tenders`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`GET /api/tenders failed with ${response.status}`);
  const body = (await response.json()) as TendersResponse;
  if (!Array.isArray(body.data)) throw new Error("Malformed tenders response.");
  return body.data;
}
