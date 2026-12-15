"use client";

import { Bookmark, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/features/locale";
import { useSavedCount } from "@/features/tenders";
import { formatNumber } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

export function MobileNav() {
  const { t, locale } = useLocale();
  const pathname = usePathname();
  const savedCount = useSavedCount();
  const onSaved = pathname.startsWith(ROUTES.saved);

  const linkClass = (active: boolean) =>
    `relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors ${
      active ? "text-brand" : "text-muted"
    }`;

  return (
    <nav
      aria-label={t("header.navigationLabel")}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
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
        <span className="relative">
          <Bookmark aria-hidden="true" className="size-5" strokeWidth={1.75} />
          {savedCount > 0 ? (
            <span className="absolute -top-1.5 start-3 min-w-4 rounded-full bg-brand px-1 text-center text-[10px] leading-4 text-white tabular-nums">
              {formatNumber(savedCount, locale)}
            </span>
          ) : null}
        </span>
        {t("header.saved")}
      </Link>
    </nav>
  );
}
