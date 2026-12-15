// @vitest-environment jsdom
import { configureStore } from "@reduxjs/toolkit";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { savedTendersReducer, saveTender, unsaveTender } from "./saved-tenders-slice";
import { syncSavedTendersWithStorage } from "./saved-tenders-storage";

const KEY = "tender-explorer.saved-tenders";

function makeStore() {
  return configureStore({ reducer: { savedTenders: savedTendersReducer } });
}

let stop: (() => void) | undefined;

beforeEach(() => window.localStorage.clear());
afterEach(() => stop?.());

describe("syncSavedTendersWithStorage", () => {
  it("restores saved ids on start", () => {
    window.localStorage.setItem(KEY, JSON.stringify(["TND-1", "TND-2"]));
    const store = makeStore();
    stop = syncSavedTendersWithStorage(store);
    expect(store.getState().savedTenders).toEqual({ ids: ["TND-1", "TND-2"], hydrated: true });
  });

  it("writes every change back to storage", () => {
    const store = makeStore();
    stop = syncSavedTendersWithStorage(store);
    store.dispatch(saveTender("TND-1"));
    store.dispatch(saveTender("TND-2"));
    store.dispatch(unsaveTender("TND-1"));
    expect(JSON.parse(window.localStorage.getItem(KEY) ?? "[]")).toEqual(["TND-2"]);
  });

  it("ignores corrupted storage", () => {
    window.localStorage.setItem(KEY, "{not json");
    const store = makeStore();
    stop = syncSavedTendersWithStorage(store);
    expect(store.getState().savedTenders.ids).toEqual([]);
  });

  it("ignores values that are not a list of valid ids", () => {
    window.localStorage.setItem(KEY, JSON.stringify(["TND-1", 5, "<script>", "a b", { id: 1 }, "ok_2"]));
    const store = makeStore();
    stop = syncSavedTendersWithStorage(store);
    expect(store.getState().savedTenders.ids).toEqual(["TND-1", "ok_2"]);
  });

  it("limits how many ids are restored", () => {
    const many = Array.from({ length: 800 }, (_, index) => `T${index}`);
    window.localStorage.setItem(KEY, JSON.stringify(many));
    const store = makeStore();
    stop = syncSavedTendersWithStorage(store);
    expect(store.getState().savedTenders.ids).toHaveLength(500);
  });

  it("picks up changes made in another tab", () => {
    const store = makeStore();
    stop = syncSavedTendersWithStorage(store);
    window.localStorage.setItem(KEY, JSON.stringify(["TND-9"]));
    window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
    expect(store.getState().savedTenders.ids).toEqual(["TND-9"]);
  });

  it("stops syncing after cleanup", () => {
    const store = makeStore();
    const cleanup = syncSavedTendersWithStorage(store);
    cleanup();
    store.dispatch(saveTender("TND-1"));
    expect(window.localStorage.getItem(KEY)).toBeNull();
  });
});
