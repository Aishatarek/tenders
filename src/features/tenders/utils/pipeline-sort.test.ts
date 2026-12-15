import { describe, expect, it } from "vitest";
import { sortTendersByDeadline } from "./pipeline";
import { makeTender } from "./test-fixtures";

const ids = (list: readonly { id: string }[]) => list.map((tender) => tender.id);

describe("sortTendersByDeadline", () => {
  const tenders = [
    makeTender({ id: "B", deadline: "2026-03-01" }),
    makeTender({ id: "A", deadline: "2026-01-01" }),
    makeTender({ id: "C", deadline: "2026-02-01" }),
  ];

  it("sorts the nearest deadline first", () => {
    expect(ids(sortTendersByDeadline(tenders, "deadline_asc"))).toEqual(["A", "C", "B"]);
  });

  it("sorts the furthest deadline first", () => {
    expect(ids(sortTendersByDeadline(tenders, "deadline_desc"))).toEqual(["B", "C", "A"]);
  });

  it("breaks ties by id so the order is stable", () => {
    const same = [
      makeTender({ id: "2", deadline: "2026-01-01" }),
      makeTender({ id: "1", deadline: "2026-01-01" }),
    ];
    expect(ids(sortTendersByDeadline(same, "deadline_asc"))).toEqual(["1", "2"]);
  });

  it("puts invalid dates last in either direction", () => {
    const withBad = [...tenders, makeTender({ id: "X", deadline: "not-a-date" })];
    expect(ids(sortTendersByDeadline(withBad, "deadline_asc")).at(-1)).toBe("X");
    expect(ids(sortTendersByDeadline(withBad, "deadline_desc")).at(-1)).toBe("X");
  });

  it("does not change the input array", () => {
    const copy = [...tenders];
    sortTendersByDeadline(tenders, "deadline_asc");
    expect(tenders).toEqual(copy);
  });
});
