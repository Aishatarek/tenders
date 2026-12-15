// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import type { ChangeEvent } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDebouncedSearch } from "./use-debounced-search";

const typed = (text: string) => ({ target: { value: text } }) as ChangeEvent<HTMLInputElement>;

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("useDebouncedSearch", () => {
  it("commits only after the user pauses typing", () => {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useDebouncedSearch({ value: "", onCommit }));

    act(() => result.current.onChange(typed("sch")));
    act(() => vi.advanceTimersByTime(250));
    expect(onCommit).not.toHaveBeenCalled();

    act(() => result.current.onChange(typed("school")));
    act(() => vi.advanceTimersByTime(300));
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith("school");
  });

  it("commits immediately on submit with trimmed text", () => {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useDebouncedSearch({ value: "", onCommit }));
    act(() => result.current.onChange(typed("  road  ")));
    act(() => result.current.submit());
    expect(onCommit).toHaveBeenCalledWith("road");
    act(() => vi.advanceTimersByTime(500));
    expect(onCommit).toHaveBeenCalledTimes(1);
  });

  it("clears the draft and commits an empty search", () => {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useDebouncedSearch({ value: "road", onCommit }));
    act(() => result.current.clear());
    expect(result.current.draft).toBe("");
    expect(onCommit).toHaveBeenCalledWith("");
  });

  it("follows the value when it changes from outside", () => {
    const { result, rerender } = renderHook(({ value }) => useDebouncedSearch({ value, onCommit: vi.fn() }), {
      initialProps: { value: "a" },
    });
    rerender({ value: "b" });
    expect(result.current.draft).toBe("b");
  });
});
