"use client";

import { PAGE_SIZE, getPageInfo, getPageWindow, type PageInfo, type PageWindowItem } from "@/lib/pagination";

interface UsePaginationOptions {
  totalItems: number;
  page: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
}

export interface Pagination extends PageInfo {
  hasPrevious: boolean;
  hasNext: boolean;
  pageWindow: PageWindowItem[];
  goTo: (page: number) => void;
  next: () => void;
  previous: () => void;
}

export function usePagination({
  totalItems,
  page: requestedPage,
  onPageChange,
  pageSize = PAGE_SIZE,
}: UsePaginationOptions): Pagination {
  const info = getPageInfo(totalItems, requestedPage, pageSize);

  function goTo(target: number) {
    const page = Math.min(Math.max(Math.floor(target), 1), info.totalPages);
    if (page !== info.page) onPageChange(page);
  }

  return {
    ...info,
    hasPrevious: info.page > 1,
    hasNext: info.page < info.totalPages,
    pageWindow: getPageWindow(info.page, info.totalPages),
    goTo,
    next: () => goTo(info.page + 1),
    previous: () => goTo(info.page - 1),
  };
}
