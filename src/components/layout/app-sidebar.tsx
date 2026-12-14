"use client";

import { Gavel } from "lucide-react";
import Link from "next/link";
import { useLocale } from "@/features/locale";
import { SidebarNav } from "./sidebar-nav";
import { Skyline } from "./skyline";

export function BrandMark() {
  const { t } = useLocale();
  return (
    <Link href="/tenders" className="flex min-h-11 items-center gap-3 rounded-xl">
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white">
        <Gavel aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <span className="text-lg font-bold leading-tight text-brand-dark">{t("brand.name")}</span>
    </Link>
  );
}

/** Desktop navigation. On phones the All/Saved tabs above the results do the same job. */
export function AppSidebar() {
  return (
    <aside className="hidden border-e border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
      <div className="px-5 pt-6">
        <BrandMark />
      </div>
      <SidebarNav />
      <Skyline className="mt-auto w-full px-3 pb-4" />
    </aside>
  );
}
