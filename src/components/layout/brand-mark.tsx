import { Gavel } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { getTranslator } from "@/i18n/server";

export async function BrandMark() {
  const { t } = await getTranslator();
  return (
    <Link href={ROUTES.tenders} className="flex min-h-11 items-center gap-3 rounded-lg">
      <span className="flex size-10 items-center justify-center rounded-lg bg-brand text-white">
        <Gavel aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <span className="text-lg font-bold leading-tight text-brand-dark">{t("brand.name")}</span>
    </Link>
  );
}
