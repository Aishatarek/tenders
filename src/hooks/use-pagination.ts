"use client";

import { useCallback, useMemo } from "react";
import {
  PAGE_SIZE,
  getPageInfo,
  getPageWindow,
  type PageInfo,
  type PageWindowItem,
} from "@/lib/pagination";

interface UsePaginationOptions {
  totalItems: number;
  /** The requested page (1-based). Out-of-range values are clamped. */
  page: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
}

export interface Pagination extends PageInfo {
  hasPrevious: boolean;
  hasNext: boolean;
  /** Page numbers and ellipses to render, e.g. `[1, "start-ellipsis", 4, 5, 6, "end-ellipsis", 20]`. */
  pageWindow: PageWindowItem[];
  goTo: (page: number) => void;
  next: () => void;
  previous: () => void;
}

/**
 * Pagination state for any list. The page itself lives with the caller (URL,
 * state, ...); the hook clamps it, derives everything the UI needs, and
 * calls `onPageChange` with valid pages only.
 */
export function usePagination({
  totalItems,
  page: requestedPage,
  onPageChange,
  pageSize = PAGE_SIZE,
}: UsePaginationOptions): Pagination {
  const info = useMemo(
    () => getPageInfo(totalItems, requestedPage, pageSize),
    [totalItems, requestedPage, pageSize],
  );
  const { page, totalPages } = info;

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.min(Math.max(Math.floor(target), 1), totalPages);
      if (clamped !== page) onPageChange(clamped);
    },
    [onPageChange, page, totalPages],
  );

  return {
    ...info,
    hasPrevious: page > 1,
    hasNext: page < totalPages,
    pageWindow: useMemo(() => getPageWindow(page, totalPages), [page, totalPages]),
    goTo,
    next: useCallback(() => goTo(page + 1), [goTo, page]),
    previous: useCallback(() => goTo(page - 1), [goTo, page]),
  };
}
