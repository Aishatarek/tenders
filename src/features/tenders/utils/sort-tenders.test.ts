import { describe, expect, it } from "vitest";
import { sortTendersByDeadline } from "./sort-tenders";
import { makeTender } from "./test-fixtures";

const tenders = [
  makeTender({ id: "late", deadline: "2026-12-01" }),
  makeTender({ id: "bad", deadline: "not-a-date" }),
  makeTender({ id: "soon", deadline: "2026-02-10" }),
  makeTender({ id: "tie-b", deadline: "2026-05-05" }),
  makeTender({ id: "tie-a", deadline: "2026-05-05" }),
  makeTender({ id: "empty", deadline: "" }),
];

const order = (dir: "deadline_asc" | "deadline_desc") =>
  sortTendersByDeadline(tenders, dir).map((t) => t.id);

describe("sortTendersByDeadline", () => {
  it("sorts soonest first, breaking ties by id and putting invalid dates last", () => {
    expect(order("deadline_asc")).toEqual(["soon", "tie-a", "tie-b", "late", "bad", "empty"]);
  });

  it("sorts latest first and still puts invalid dates last", () => {
    expect(order("deadline_desc")).toEqual(["late", "tie-a", "tie-b", "soon", "bad", "empty"]);
  });

  it("does not mutate its input", () => {
    const before = tenders.map((t) => t.id);
    sortTendersByDeadline(tenders, "deadline_desc");
    expect(tenders.map((t) => t.id)).toEqual(before);
  });
});
