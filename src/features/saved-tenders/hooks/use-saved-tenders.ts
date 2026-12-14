"use client";

import { useCallback } from "react";
import { useHydrated } from "@/lib/use-hydrated";
import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";
import {
  selectSavedHydrated,
  selectSavedIdSet,
} from "@/features/saved-tenders/store/saved-tenders-slice";
import { saveTender, unsaveTender } from "@/features/saved-tenders/store/saved-tenders-slice";

/**
 * Saved tender ids from the Redux store, shared by every page and component.
 * Empty until `hydrated` is true (ids are restored from localStorage after mount).
 */
const NO_IDS: ReadonlySet<string> = new Set();

export function useSavedTenders() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const ready = useHydrated();
  const storedIds = useAppSelector(selectSavedIdSet);
  const storedHydrated = useAppSelector(selectSavedHydrated);
  const savedIds = ready ? storedIds : NO_IDS;
  const hydrated = ready && storedHydrated;

  const isSaved = useCallback((id: string) => savedIds.has(id), [savedIds]);

  /** Toggles an id and returns whether it is saved afterwards. */
  const toggle = useCallback(
    (id: string): boolean => {
      const wasSaved = store.getState().savedTenders.ids.includes(id);
      dispatch(wasSaved ? unsaveTender(id) : saveTender(id));
      return !wasSaved;
    },
    [dispatch, store],
  );

  return { savedIds, hydrated, isSaved, toggle };
}
