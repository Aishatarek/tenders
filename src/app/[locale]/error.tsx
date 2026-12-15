"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/features/locale";

export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const { t } = useLocale();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StateMessage
      role="alert"
      tone="danger"
      headingLevel={1}
      icon={TriangleAlert}
      title={t("errorPage.title")}
      description={t("errorPage.description")}
    >
      <Button variant="primary" onClick={retry}>
        <RotateCcw aria-hidden="true" className="size-4" />
        {t("states.error.retry")}
      </Button>
    </StateMessage>
  );
}
