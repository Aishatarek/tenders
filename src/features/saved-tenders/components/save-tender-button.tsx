"use client";

import { Bookmark } from "lucide-react";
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
      className={`-my-2 -me-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-sm px-2 text-sm font-semibold transition-colors hover:bg-paper-deep ${
        saved ? "text-accent" : "text-muted hover:text-ink"
      }`}
    >
      <Bookmark
        aria-hidden="true"
        strokeWidth={1.75}
        className={`size-5 ${saved ? "fill-current" : ""}`}
      />
      <span className="sr-only sm:not-sr-only">
        {t(saved ? "tender.savedShort" : "tender.saveShort")}
      </span>
    </button>
  );
}
