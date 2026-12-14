"use client";

import { Bookmark, BookmarkMinus, X } from "lucide-react";
import { useEffect } from "react";
import { useLocale } from "@/contexts/locale-context";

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
        <div className="pointer-events-auto flex max-w-full items-center gap-3 rounded-lg bg-slate-900 py-2 ps-4 pe-2 text-sm text-white shadow-lg">
          {toast.saved ? (
            <Bookmark aria-hidden="true" className="size-4 shrink-0 fill-current text-teal-300" />
          ) : (
            <BookmarkMinus aria-hidden="true" className="size-4 shrink-0 text-slate-300" />
          )}
          <span className="min-w-0">
            {t(toast.saved ? "toast.saved" : "toast.removed", { id: toast.tenderId })}
          </span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label={t("toast.dismiss")}
            className="flex size-9 shrink-0 items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
