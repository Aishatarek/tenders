// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { usePagination } from "./use-pagination";

describe("usePagination", () => {
  it("exposes the page range and neighbours", () => {
    const { result } = renderHook(() => usePagination({ totalItems: 45, page: 2, onPageChange: vi.fn() }));
    expect(result.current).toMatchObject({
      page: 2,
      totalPages: 5,
      firstItem: 11,
      lastItem: 20,
      hasPrevious: true,
      hasNext: true,
    });
  });

  it("moves to the next and previous pages", () => {
    const onPageChange = vi.fn();
    const { result } = renderHook(() => usePagination({ totalItems: 45, page: 2, onPageChange }));
    result.current.next();
    result.current.previous();
    expect(onPageChange.mock.calls).toEqual([[3], [1]]);
  });

  it("clamps goTo and does not fire for the current page", () => {
    const onPageChange = vi.fn();
    const { result } = renderHook(() => usePagination({ totalItems: 45, page: 5, onPageChange }));
    result.current.goTo(5);
    result.current.next();
    expect(onPageChange).not.toHaveBeenCalled();
    result.current.goTo(99);
    expect(onPageChange).not.toHaveBeenCalled();
    result.current.goTo(-3);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});
