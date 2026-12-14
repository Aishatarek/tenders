"use client";

import { createSelector } from "@reduxjs/toolkit";
import { selectSavedIds } from "@/features/saved-tenders";
import { tendersApi } from "@/features/tenders/services/api";
import { useHydrated } from "@/lib/use-hydrated";
import { useAppSelector } from "@/store/hooks";
import type { RootState } from "@/store/make-store";

const selectTenders = (state: RootState) =>
  tendersApi.endpoints.getTenders.select()(state).data;

/**
 * Number of saved tenders that actually exist in the dataset, so the nav
 * badge always matches what the saved page can show. Until the dataset has
 * loaded it falls back to the raw id count.
 */
const selectSavedCount = createSelector(
  [selectSavedIds, selectTenders],
  (ids, tenders) =>
    tenders ? tenders.filter((tender) => ids.includes(tender.id)).length : ids.length,
);

export function useSavedCount(): number {
  const count = useAppSelector(selectSavedCount);
  return useHydrated() ? count : 0;
}
