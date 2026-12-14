"use client";

import { Heart } from "lucide-react";
import { useLocale } from "@/features/locale";

interface SaveTenderButtonProps {
  tenderId: string;
  saved: boolean;
  onToggle: (tenderId: string) => void;
}

export function SaveTenderButton({ tenderId, saved, onToggle }: SaveTenderButtonProps) {
  const { t } = useLocale();

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={t(saved ? "tender.unsaveAria" : "tender.saveAria", { id: tenderId })}
      onClick={() => onToggle(tenderId)}
      className={`-m-1.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-brand-soft ${
        saved ? "text-brand" : "text-muted hover:text-brand"
      }`}
    >
      <Heart
        aria-hidden="true"
        strokeWidth={1.75}
        className={`size-6 ${saved ? "fill-current" : ""}`}
      />
    </button>
  );
}
