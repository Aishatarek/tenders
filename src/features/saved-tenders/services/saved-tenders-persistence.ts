import type { PersistenceConfig } from "@/store/connect-persistence";
import { parseSavedIds } from "@/features/saved-tenders/utils/saved-ids";
import {
  savedTendersRestored,
  selectSavedIds,
  type SavedTendersState,
} from "@/features/saved-tenders/store/saved-tenders-slice";

/** Persisted in localStorage under the same key as before, so existing saved tenders survive. */
export const savedTendersPersistence: PersistenceConfig<
  { savedTenders: SavedTendersState },
  readonly string[]
> = {
  key: "tender-explorer.saved-tenders",
  select: selectSavedIds,
  parse: parseSavedIds,
  serialize: (ids) => JSON.stringify(ids),
  restore: savedTendersRestored,
};
