"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { connectSavedTendersPersistence } from "@/features/tenders/store/saved-tenders-persistence";
import { makeStore } from "./make-store";

export function StoreProvider({ children }: { children: ReactNode }) {
  // Lazily created once per mounted provider (per browser session / per request).
  const [store] = useState(makeStore);

  // localStorage is an external system and only exists in the browser, so
  // restoring and persisting saved ids happens after mount, never during SSR.
  useEffect(() => connectSavedTendersPersistence(store), [store]);

  return <Provider store={store}>{children}</Provider>;
}
