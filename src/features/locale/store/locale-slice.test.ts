import { describe, expect, it } from "vitest";
import { localePersistence } from "@/features/locale/services/locale-persistence";
import { localeReducer, setLocale } from "./locale-slice";

describe("locale slice", () => {
  it("defaults to Arabic", () => {
    expect(localeReducer(undefined, { type: "@@init" })).toEqual({ locale: "ar" });
  });

  it("switches language", () => {
    expect(localeReducer({ locale: "ar" }, setLocale("en"))).toEqual({ locale: "en" });
  });

  it("only accepts known stored values", () => {
    expect(localePersistence.parse("en")).toBe("en");
    expect(localePersistence.parse("fr")).toBe("ar");
    expect(localePersistence.parse(null)).toBe("ar");
  });
});
