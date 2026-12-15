import { describe, expect, it } from "vitest";
import {
  savedTendersReducer,
  savedTendersRestored,
  saveTender,
  unsaveTender,
  type SavedTendersState,
} from "./saved-tenders-slice";

const empty: SavedTendersState = { ids: [], hydrated: false };

describe("savedTendersReducer", () => {
  it("saves a tender once", () => {
    let state = savedTendersReducer(empty, saveTender("A"));
    state = savedTendersReducer(state, saveTender("A"));
    expect(state.ids).toEqual(["A"]);
  });

  it("removes a saved tender and ignores unknown ids", () => {
    let state = savedTendersReducer({ ids: ["A", "B"], hydrated: true }, unsaveTender("A"));
    expect(state.ids).toEqual(["B"]);
    state = savedTendersReducer(state, unsaveTender("Z"));
    expect(state.ids).toEqual(["B"]);
  });

  it("restores ids without duplicates and marks the state as hydrated", () => {
    const state = savedTendersReducer(empty, savedTendersRestored(["A", "B", "A"]));
    expect(state).toEqual({ ids: ["A", "B"], hydrated: true });
  });
});
