"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { localePersistence } from "@/features/locale";
import { savedTendersPersistence } from "@/features/saved-tenders";
import { connectPersistence } from "./connect-persistence";
import { makeStore } from "./make-store";

export function StoreProvider({ children }: { children: ReactNode }) {
  // Lazily created once per mounted provider (per browser session / per request).
  const [store] = useState(makeStore);

  // localStorage only exists in the browser, so the language and the saved
  // tenders are restored and persisted after mount, never during SSR.
  useEffect(() => {
    const disconnect = [
      connectPersistence(store, localePersistence),
      connectPersistence(store, savedTendersPersistence),
    ];
    return () => disconnect.forEach((fn) => fn());
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
