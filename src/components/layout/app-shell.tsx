"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/features/locale";
import { AppHeader } from "@/components/layout/app-header";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useLocale();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-sm bg-ink px-4 py-2 text-sm font-medium text-paper focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("header.skipToContent")}
      </a>
      <AppHeader />
      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
      >
        {children}
      </main>
      <footer className="border-t border-rule">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted sm:px-6 lg:px-8">
          {t("page.footerNote")}
        </p>
      </footer>
    </>
  );
}
