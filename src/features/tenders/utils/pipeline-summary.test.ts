import { describe, expect, it } from "vitest";
import { countByStatus, summarizeTenders } from "./pipeline";
import { makeTender } from "./test-fixtures";

describe("summarizeTenders", () => {
  it("counts totals, open, closing soon and distinct regions", () => {
    const summary = summarizeTenders([
      makeTender({ id: "a", status: "open", region: "riyadh" }),
      makeTender({ id: "b", status: "open", region: "riyadh" }),
      makeTender({ id: "c", status: "closing_soon", region: "asir" }),
      makeTender({ id: "d", status: "closed", region: "qassim" }),
    ]);
    expect(summary).toEqual({ total: 4, open: 2, closingSoon: 1, regions: 3 });
  });

  it("is all zeros for an empty list", () => {
    expect(summarizeTenders([])).toEqual({ total: 0, open: 0, closingSoon: 0, regions: 0 });
  });
});

describe("countByStatus", () => {
  it("counts every status, including empty ones, in a stable order", () => {
    const counts = countByStatus([
      makeTender({ id: "a", status: "open" }),
      makeTender({ id: "b", status: "open" }),
      makeTender({ id: "c", status: "awarded" }),
    ]);
    expect(counts).toEqual([
      { status: "open", count: 2 },
      { status: "closing_soon", count: 0 },
      { status: "closed", count: 0 },
      { status: "awarded", count: 1 },
    ]);
  });
});
