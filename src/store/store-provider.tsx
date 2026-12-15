"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { syncSavedTendersWithStorage } from "@/features/saved-tenders";
import { makeStore } from "./make-store";

export function StoreProvider({ children }: { children: ReactNode }) {
  // One store per mounted provider, so state is never shared between requests.
  const [store] = useState(makeStore);

  useEffect(() => syncSavedTendersWithStorage(store), [store]);

  return <Provider store={store}>{children}</Provider>;
}
