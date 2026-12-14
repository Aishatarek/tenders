"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "@/contexts/locale-context";
import { StoreProvider } from "@/store/store-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <LocaleProvider>{children}</LocaleProvider>
    </StoreProvider>
  );
}
