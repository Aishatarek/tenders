import type { UnknownAction } from "@reduxjs/toolkit";
import { savedTendersRestored, type SavedTendersState } from "./saved-tenders-slice";

const STORAGE_KEY = "tender-explorer.saved-tenders";

const VALID_ID = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_SAVED_IDS = 500;

interface SavedTendersStore {
  getState(): { savedTenders: SavedTendersState };
  dispatch(action: UnknownAction): unknown;
  subscribe(listener: () => void): () => void;
}

function readIds(): string[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(stored)) return [];
    return stored
      .filter((id): id is string => typeof id === "string" && VALID_ID.test(id))
      .slice(0, MAX_SAVED_IDS);
  } catch {
    return [];
  }
}

function writeIds(ids: readonly string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage is blocked or full. The ids still live in Redux for this session.
  }
}

export function syncSavedTendersWithStorage(store: SavedTendersStore): () => void {
  store.dispatch(savedTendersRestored(readIds()));
  let lastIds = store.getState().savedTenders.ids;

  // Store -> storage
  const unsubscribe = store.subscribe(() => {
    const ids = store.getState().savedTenders.ids;
    if (ids === lastIds) return;
    lastIds = ids;
    writeIds(ids);
  });

  // Another tab changed storage -> store
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      store.dispatch(savedTendersRestored(readIds()));
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    unsubscribe();
    window.removeEventListener("storage", onStorage);
  };
}
