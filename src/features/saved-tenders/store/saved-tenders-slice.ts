import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface SavedTendersState {
  ids: string[];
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
    savedTendersRestored(state, action: PayloadAction<readonly string[]>) {
      state.ids = [...new Set(action.payload)];
      state.hydrated = true;
    },
  },
});

export const { saveTender, unsaveTender, savedTendersRestored } =
  savedTendersSlice.actions;
export const savedTendersReducer = savedTendersSlice.reducer;

type WithSavedTenders = { savedTenders: SavedTendersState };

export const selectSavedIds = (state: WithSavedTenders) => state.savedTenders.ids;
export const selectSavedHydrated = (state: WithSavedTenders) => state.savedTenders.hydrated;
