"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { createLocalStorageStore } from "@/lib/local-storage-store";
import { parseSavedIds, toggleSavedId } from "../utils/saved-ids";

const EMPTY: readonly string[] = [];

const savedStore = createLocalStorageStore<readonly string[]>({
  key: "tender-explorer.saved-tenders",
  fallback: EMPTY,
  parse: parseSavedIds,
  serialize: (ids) => JSON.stringify(ids),
});

/**
 * Saved tender ids, persisted in localStorage.
 * Empty on the server and during hydration, then restored from storage.
 */
export function useSavedTenders() {
  const ids = useSyncExternalStore(
    savedStore.subscribe,
    savedStore.getSnapshot,
    savedStore.getServerSnapshot,
  );
  const savedIds = useMemo<ReadonlySet<string>>(() => new Set(ids), [ids]);

  const isSaved = useCallback((id: string) => savedIds.has(id), [savedIds]);

  /** Toggles an id and returns whether it is saved afterwards. */
  const toggle = useCallback((id: string): boolean => {
    const next = toggleSavedId(savedStore.getSnapshot(), id);
    savedStore.set(next);
    return next.includes(id);
  }, []);

  return { savedIds, isSaved, toggle };
}
