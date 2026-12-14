"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/features/locale";
import { AppSidebar } from "./app-sidebar";
import { AppTopBar } from "./app-top-bar";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useLocale();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("header.skipToContent")}
      </a>
      {/* First in the grid, so it sits on the start side: right in Arabic, left in English. */}
      <AppSidebar />
      <div className="flex min-w-0 flex-col">
        <AppTopBar />
        <main id="main-content" className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer>
          <p className="px-4 pb-6 text-xs text-muted sm:px-6 lg:px-8">{t("page.footerNote")}</p>
        </footer>
      </div>
    </div>
  );
}
