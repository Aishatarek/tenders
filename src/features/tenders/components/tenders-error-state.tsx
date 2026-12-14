"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/contexts/locale-context";

interface TendersErrorStateProps {
  isRetrying: boolean;
  onRetry: () => void;
}

export function TendersErrorState({ isRetrying, onRetry }: TendersErrorStateProps) {
  const { t } = useLocale();

  return (
    <StateMessage
      role="alert"
      tone="danger"
      icon={TriangleAlert}
      title={t("states.error.title")}
      description={t("states.error.description")}
    >
      <Button variant="primary" onClick={onRetry} disabled={isRetrying}>
        <RotateCcw
          aria-hidden="true"
          className={`size-4 ${isRetrying ? "animate-spin motion-reduce:animate-none" : ""}`}
        />
        {t(isRetrying ? "states.error.retrying" : "states.error.retry")}
      </Button>
    </StateMessage>
  );
}
