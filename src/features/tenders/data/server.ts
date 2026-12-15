import "server-only";
import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Tender } from "@/features/tenders/types";

const TENDERS_FILE = path.join(process.cwd(), "data", "tenders.json");

export async function readTenders(): Promise<Tender[]> {
  "use cache";
  cacheLife("minutes");
  const contents = await readFile(TENDERS_FILE, "utf-8");
  return JSON.parse(contents) as Tender[];
}
