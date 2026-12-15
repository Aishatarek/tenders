"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import {
  DEFAULT_TENDER_QUERY,
  applyQueryPatch,
  parseTenderQuery,
  serializeTenderQuery,
  type TenderQuery,
} from "@/features/tenders/utils/query-params";

type NavigationMode = "push" | "replace";

export function useTenderQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();

  const query = useMemo(
    () => parseTenderQuery(new URLSearchParams(queryString)),
    [queryString],
  );

  const update = useCallback(
    (patch: Partial<TenderQuery>, mode: NavigationMode = "push") => {
      const current = parseTenderQuery(new URLSearchParams(window.location.search));
      const next = serializeTenderQuery(applyQueryPatch(current, patch));
      router[mode](next ? `${pathname}?${next}` : pathname, {
        scroll: patch.page !== undefined,
      });
    },
    [router, pathname],
  );

  const reset = useCallback(
    () =>
      update({
        search: DEFAULT_TENDER_QUERY.search,
        category: null,
        status: null,
        region: null,
        savedOnly: false,
      }),
    [update],
  );

  return { query, update, reset };
}
