import type { Store } from "@reduxjs/toolkit";
import { parseSavedIds } from "./saved-ids";
import { savedTendersRestored, type SavedTendersState } from "./saved-tenders-slice";

/** Unchanged from the previous implementation, so existing saved tenders survive the migration. */
export const SAVED_TENDERS_STORAGE_KEY = "tender-explorer.saved-tenders";

function readSavedIds(): readonly string[] {
  try {
    return parseSavedIds(window.localStorage.getItem(SAVED_TENDERS_STORAGE_KEY));
  } catch {
    return [];
  }
}

function writeSavedIds(ids: readonly string[]) {
  try {
    window.localStorage.setItem(SAVED_TENDERS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage unavailable (private mode, quota): Redux still holds the ids for this session.
  }
}

/**
 * Client-only wiring between the store and localStorage. Call it from an
 * effect: it must never run during server rendering.
 *
 * 1. Restores persisted ids (merged with anything saved before restore ran).
 * 2. Writes every later change back to storage, but only once hydrated, so
 *    an empty pre-hydration state can never overwrite stored data.
 * 3. Applies changes made in other tabs.
 *
 * Returns a cleanup function that removes both listeners.
 */
export function connectSavedTendersPersistence(
  store: Store<{ savedTenders: SavedTendersState }>,
): () => void {
  const current = store.getState().savedTenders.ids;
  store.dispatch(savedTendersRestored([...readSavedIds(), ...current]));

  let lastWritten = store.getState().savedTenders.ids;
  writeSavedIds(lastWritten);

  const unsubscribe = store.subscribe(() => {
    const { ids, hydrated } = store.getState().savedTenders;
    if (!hydrated || ids === lastWritten) return;
    lastWritten = ids;
    writeSavedIds(ids);
  });

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== SAVED_TENDERS_STORAGE_KEY) return;
    store.dispatch(savedTendersRestored(readSavedIds()));
    lastWritten = store.getState().savedTenders.ids;
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    unsubscribe();
    window.removeEventListener("storage", handleStorage);
  };
}
