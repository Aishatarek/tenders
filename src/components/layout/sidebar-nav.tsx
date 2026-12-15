"use client";

import { Bookmark, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/features/locale";
import { useSavedCount } from "@/features/tenders";
import { formatNumber } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

export function SidebarNav() {
  const { t, locale } = useLocale();
  const pathname = usePathname();
  const savedCount = useSavedCount();
  const onSaved = pathname.startsWith(ROUTES.saved);

  const linkClass = (active: boolean) =>
    `flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors ${
      active ? "bg-brand text-white shadow-sm" : "text-ink hover:bg-brand-soft"
    }`;

  return (
    <nav aria-label={t("header.navigationLabel")} className="mt-8 flex flex-col gap-1.5 px-4">
      <Link
        href={ROUTES.tenders}
        aria-current={!onSaved ? "page" : undefined}
        className={linkClass(!onSaved)}
      >
        <LayoutGrid aria-hidden="true" className="size-5" strokeWidth={1.75} />
        {t("header.tenders")}
      </Link>
      <Link
        href={ROUTES.saved}
        aria-current={onSaved ? "page" : undefined}
        className={linkClass(onSaved)}
      >
        <Bookmark aria-hidden="true" className="size-5" strokeWidth={1.75} />
        {t("header.saved")}
        {savedCount > 0 ? (
          <span
            className={`ms-auto rounded-full px-2 text-xs tabular-nums ${
              onSaved ? "bg-white/20" : "bg-brand-soft text-brand"
            }`}
          >
            {formatNumber(savedCount, locale)}
          </span>
        ) : null}
      </Link>
    </nav>
  );
}
