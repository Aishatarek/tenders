import { describe, expect, it } from "vitest";
import {
  savedTendersReducer,
  savedTendersRestored,
  saveTender,
  unsaveTender,
  type SavedTendersState,
} from "./saved-tenders-slice";

const initial: SavedTendersState = { ids: [], hydrated: false };

describe("savedTenders slice", () => {
  it("starts empty and not hydrated", () => {
    expect(savedTendersReducer(undefined, { type: "@@init" })).toEqual(initial);
  });

  it("saves an id once", () => {
    let state = savedTendersReducer(initial, saveTender("a"));
    state = savedTendersReducer(state, saveTender("a"));
    expect(state.ids).toEqual(["a"]);
  });

  it("unsaves an id and ignores unknown ids", () => {
    let state = savedTendersReducer({ ids: ["a", "b"], hydrated: true }, unsaveTender("a"));
    expect(state.ids).toEqual(["b"]);
    state = savedTendersReducer(state, unsaveTender("zzz"));
    expect(state.ids).toEqual(["b"]);
  });

  it("restores de-duplicated ids and marks the slice hydrated", () => {
    const state = savedTendersReducer(initial, savedTendersRestored(["a", "b", "a"]));
    expect(state).toEqual({ ids: ["a", "b"], hydrated: true });
  });
});
