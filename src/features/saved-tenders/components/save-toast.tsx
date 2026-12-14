"use client";

import { Heart, HeartOff, X } from "lucide-react";
import { useEffect } from "react";
import { useLocale } from "@/features/locale";

export interface SaveToastState {
  /** Changes on every action so repeated toggles restart the timer. */
  key: number;
  tenderId: string;
  saved: boolean;
}

const DISMISS_AFTER_MS = 2500;

interface SaveToastProps {
  toast: SaveToastState | null;
  onDismiss: () => void;
}

export function SaveToast({ toast, onDismiss }: SaveToastProps) {
  const { t } = useLocale();
  const key = toast?.key;

  useEffect(() => {
    if (key === undefined) return;
    const timer = setTimeout(onDismiss, DISMISS_AFTER_MS);
    return () => clearTimeout(timer);
  }, [key, onDismiss]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      {toast ? (
        <div className="pointer-events-auto flex max-w-full items-center gap-3 rounded-xl bg-ink py-1 ps-4 pe-1 text-sm text-white shadow-lift">
          {toast.saved ? (
            <Heart aria-hidden="true" className="size-4 shrink-0 fill-current text-brand-soft" />
          ) : (
            <HeartOff aria-hidden="true" className="size-4 shrink-0 text-line" />
          )}
          <span className="min-w-0">
            {t(toast.saved ? "toast.saved" : "toast.removed", { id: toast.tenderId })}
          </span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label={t("toast.dismiss")}
            className="flex size-11 shrink-0 items-center justify-center text-line hover:text-white"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
