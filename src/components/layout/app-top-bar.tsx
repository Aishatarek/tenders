"use client";

import { BrandMark } from "./app-sidebar";
import { LanguageSwitcher } from "./language-switcher";

export function AppTopBar() {
  return (
    <header className="mx-4 mt-4 flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-white px-4 shadow-card sm:mx-6 lg:mx-8 lg:justify-end">
      <div className="lg:hidden">
        <BrandMark />
      </div>
      <LanguageSwitcher />
    </header>
  );
}
