/** Parses the persisted value into a de-duplicated list of string ids. */
export function parseSavedIds(raw: string | null): readonly string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const ids = parsed.filter((item): item is string => typeof item === "string");
    return [...new Set(ids)];
  } catch {
    return [];
  }
}

/** Adds the id if absent, removes it if present. Never produces duplicates. */
export function toggleSavedId(ids: readonly string[], id: string): readonly string[] {
  return ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id];
}
