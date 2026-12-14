"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/contexts/locale-context";
import { AppHeader } from "@/components/layout/app-header";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useLocale();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-white px-4 py-2 text-sm font-medium text-teal-800 shadow-lg focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("header.skipToContent")}
      </a>
      <AppHeader />
      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        {children}
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          {t("page.footerNote")}
        </p>
      </footer>
    </>
  );
}
