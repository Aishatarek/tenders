import { FileQuestion } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { getTranslator } from "@/i18n/server";
import { ROUTES } from "@/lib/routes";

export default async function NotFound() {
  const { t } = await getTranslator();
  return (
    <StateMessage
      headingLevel={1}
      icon={FileQuestion}
      title={t("notFound.title")}
      description={t("notFound.description")}
    >
      <Link href={ROUTES.tenders} className={buttonClasses("primary", "px-6")}>
        {t("notFound.back")}
      </Link>
    </StateMessage>
  );
}
