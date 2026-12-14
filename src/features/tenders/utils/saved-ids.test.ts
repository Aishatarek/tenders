import { describe, expect, it } from "vitest";
import { parseSavedIds, toggleSavedId } from "./saved-ids";

describe("parseSavedIds", () => {
  it("reads a JSON array of ids", () => {
    expect(parseSavedIds('["TND-1001","TND-1002"]')).toEqual(["TND-1001", "TND-1002"]);
  });

  it("removes duplicates and non-strings", () => {
    expect(parseSavedIds('["a","a",1,null,"b",{"x":1}]')).toEqual(["a", "b"]);
  });

  it.each([null, "", "not json", "{}", '"a"', "42"])("returns [] for %j", (raw) => {
    expect(parseSavedIds(raw)).toEqual([]);
  });
});

describe("toggleSavedId", () => {
  it("adds then removes", () => {
    const added = toggleSavedId(["a"], "b");
    expect(added).toEqual(["a", "b"]);
    expect(toggleSavedId(added, "b")).toEqual(["a"]);
  });

  it("never duplicates", () => {
    expect(toggleSavedId(toggleSavedId([], "a"), "a")).toEqual([]);
  });
});
