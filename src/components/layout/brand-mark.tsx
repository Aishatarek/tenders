import { Gavel } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { getTranslator } from "@/i18n/server";

export async function BrandMark() {
  const { t } = await getTranslator();
  return (
    <Link href={ROUTES.tenders} className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg sm:gap-3">
      <span className="flex size-9 shrink-0 items-center sm:size-10 justify-center rounded-lg bg-brand text-white">
        <Gavel aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <span className="truncate text-sm font-bold leading-tight text-brand-dark sm:text-base">{t("brand.name")}</span>
    </Link>
  );
}
