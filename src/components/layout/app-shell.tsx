import type { ReactNode } from "react";
import { getTranslator } from "@/i18n/server";
import { AppSidebar } from "./app-sidebar";
import { AppTopBar } from "./app-top-bar";
import { MobileNav } from "./mobile-nav";

export async function AppShell({ children }: { children: ReactNode }) {
  const { t } = await getTranslator();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("header.skipToContent")}
      </a>
      <AppSidebar />
      <div className="flex min-w-0 flex-col">
        <AppTopBar />
        <main id="main-content" className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="pb-16 lg:pb-0">
          <p className="px-4 pb-6 text-xs text-muted sm:px-6 lg:px-8">{t("page.footerNote")}</p>
        </footer>
      </div>
      <MobileNav />
    </div>
  );
}
