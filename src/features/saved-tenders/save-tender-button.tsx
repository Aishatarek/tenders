"use client";

import { Bookmark } from "lucide-react";
import { useLocale } from "@/contexts/locale-context";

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
      className={`inline-flex size-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border text-sm font-medium transition-all active:scale-95 sm:w-auto sm:px-3.5 motion-reduce:active:scale-100 ${
        saved
          ? "border-teal-700 bg-teal-700 text-white hover:bg-teal-800"
          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
      }`}
    >
      <Bookmark aria-hidden="true" className={`size-5 sm:size-4 ${saved ? "fill-current" : ""}`} />
      <span className="sr-only sm:not-sr-only">
        {t(saved ? "tender.savedShort" : "tender.saveShort")}
      </span>
    </button>
  );
}
