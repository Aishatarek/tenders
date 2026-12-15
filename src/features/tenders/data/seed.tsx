"use client";

import type { ReactNode } from "react";
import { tendersApi } from "@/features/tenders/data/api";
import type { Tender } from "@/features/tenders/types";
import { useAppStore } from "@/store/hooks";

export function TendersSeed({ tenders, children }: { tenders: Tender[]; children: ReactNode }) {
  const store = useAppStore();

  if (!tendersApi.endpoints.getTenders.select()(store.getState()).data) {
    store.dispatch(
      tendersApi.util.upsertQueryEntries([
        { endpointName: "getTenders", arg: undefined, value: tenders },
      ]),
    );
  }

  return children;
}
