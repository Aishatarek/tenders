"use client";

import { useCallback, useMemo } from "react";
import { useHydrated } from "@/hooks/use-hydrated";
import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";
import {
  saveTender,
  selectSavedHydrated,
  selectSavedIds,
  unsaveTender,
} from "@/features/saved-tenders/store/saved-tenders-slice";

const NO_IDS: ReadonlySet<string> = new Set();

export function useSavedTenders() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const hydrating = !useHydrated();
  const ids = useAppSelector(selectSavedIds);
  const loadedFromStorage = useAppSelector(selectSavedHydrated);

  const savedIds = useMemo(() => (hydrating ? NO_IDS : new Set(ids)), [hydrating, ids]);

  const toggle = useCallback(
    (id: string): boolean => {
      const wasSaved = store.getState().savedTenders.ids.includes(id);
      dispatch(wasSaved ? unsaveTender(id) : saveTender(id));
      return !wasSaved;
    },
    [dispatch, store],
  );

  return { savedIds, hydrated: !hydrating && loadedFromStorage, toggle };
}
