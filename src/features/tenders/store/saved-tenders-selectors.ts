import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/make-store";
import { tendersApi } from "../services/tenders-api";

export const selectSavedIds = (state: RootState) => state.savedTenders.ids;
export const selectSavedHydrated = (state: RootState) => state.savedTenders.hydrated;

/** Memoised so consumers only re-render when the ids actually change. */
export const selectSavedIdSet = createSelector(
  [selectSavedIds],
  (ids): ReadonlySet<string> => new Set(ids),
);

const selectTendersResult = tendersApi.endpoints.getTenders.select();

/**
 * Number of saved tenders that actually exist in the dataset, so the nav
 * badge always matches what the saved page can show. Until the dataset has
 * loaded it falls back to the raw id count.
 */
export const selectSavedCount = createSelector(
  [selectSavedIds, (state: RootState) => selectTendersResult(state).data],
  (ids, tenders) =>
    tenders ? tenders.filter((tender) => ids.includes(tender.id)).length : ids.length,
);
