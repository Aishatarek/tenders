import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface SavedTendersState {
  /** Tender ids only, never duplicated. */
  ids: string[];
  /**
   * False until persisted ids have been restored on the client. The server
   * and the first client render both start empty, so hydration always matches.
   */
  hydrated: boolean;
}

const initialState: SavedTendersState = { ids: [], hydrated: false };

const savedTendersSlice = createSlice({
  name: "savedTenders",
  initialState,
  reducers: {
    saveTender(state, action: PayloadAction<string>) {
      if (!state.ids.includes(action.payload)) state.ids.push(action.payload);
    },
    unsaveTender(state, action: PayloadAction<string>) {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
    /** Replaces the list with ids read from storage and marks the slice hydrated. */
    savedTendersRestored(state, action: PayloadAction<readonly string[]>) {
      state.ids = [...new Set(action.payload)];
      state.hydrated = true;
    },
  },
});

export const { saveTender, unsaveTender, savedTendersRestored } =
  savedTendersSlice.actions;
export const savedTendersReducer = savedTendersSlice.reducer;
