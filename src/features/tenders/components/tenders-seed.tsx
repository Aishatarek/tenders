"use client";

import type { ReactNode } from "react";
import { useStore } from "react-redux";
import { tendersApi } from "@/features/tenders/services/api";
import type { Tender } from "@/features/tenders/types";
import type { AppStore } from "@/store/make-store";

/**
 * Puts server-loaded tenders into the RTK Query cache before the children
 * render, so the server HTML (and the first client render) already contain
 * the tenders. The cache entry then behaves like any fetched one: Retry and
 * refetching still go through `GET /api/tenders`.
 */
export function TendersSeed({ tenders, children }: { tenders: Tender[]; children: ReactNode }) {
  const store = useStore() as AppStore;

  // Idempotent: once the entry has data, later renders do nothing.
  if (!tendersApi.endpoints.getTenders.select()(store.getState()).data) {
    store.dispatch(
      tendersApi.util.upsertQueryEntries([
        { endpointName: "getTenders", arg: undefined, value: tenders },
      ]),
    );
  }

  return children;
}
