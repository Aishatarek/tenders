export const PAGE_SIZE = 10;

export interface Page<T> extends PageInfo {
  items: T[];
}

export interface PageInfo {
  /** The page actually shown, after clamping to the valid range. */
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  /** 1-based position of the first / last item on this page (0 when empty). */
  firstItem: number;
  lastItem: number;
}

/** Pure paging maths: clamps the requested page and works out the item range. */
export function getPageInfo(
  totalItems: number,
  requestedPage: number,
  pageSize: number = PAGE_SIZE,
): PageInfo {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const requested = Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1;
  const page = Math.min(Math.max(requested, 1), totalPages);
  const start = (page - 1) * pageSize;
  const count = Math.max(0, Math.min(pageSize, totalItems - start));

  return {
    page,
    pageSize,
    totalItems,
    totalPages,
    firstItem: count ? start + 1 : 0,
    lastItem: count ? start + count : 0,
  };
}

export function paginate<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize: number = PAGE_SIZE,
): Page<T> {
  const info = getPageInfo(items.length, requestedPage, pageSize);
  const start = (info.page - 1) * pageSize;
  return { ...info, items: items.slice(start, start + pageSize) };
}

export type PageWindowItem = number | "start-ellipsis" | "end-ellipsis";

/**
 * Page numbers to render: always the first and last page, the current page
 * and its neighbours, with ellipses covering the gaps.
 */
export function getPageWindow(current: number, total: number): PageWindowItem[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  const window: PageWindowItem[] = [1];
  if (start > 2) window.push("start-ellipsis");
  for (let page = start; page <= end; page++) window.push(page);
  if (end < total - 1) window.push("end-ellipsis");
  window.push(total);
  return window;
}
