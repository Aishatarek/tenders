import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseTenders } from "../utils/validate-tenders";
import type { Tender } from "../types/tender";

const TENDERS_FILE = path.join(process.cwd(), "data", "tenders.json");

/** Server-only: reads and validates the tenders dataset from disk. */
export async function readTenders(): Promise<Tender[]> {
  const contents = await readFile(TENDERS_FILE, "utf-8");
  return parseTenders(JSON.parse(contents));
}
