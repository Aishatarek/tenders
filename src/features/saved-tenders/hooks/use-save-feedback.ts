"use client";

import { useCallback, useState } from "react";
import type { SaveToastState } from "@/features/saved-tenders/components/save-toast";
import { useSavedTenders } from "./use-saved-tenders";

/** Toggling a saved tender plus the toast state that confirms it. */
export function useSaveFeedback() {
  const { toggle } = useSavedTenders();
  const [toast, setToast] = useState<SaveToastState | null>(null);

  const handleToggle = useCallback(
    (tenderId: string) => {
      const saved = toggle(tenderId);
      setToast({ key: Date.now(), tenderId, saved });
    },
    [toggle],
  );
  const dismissToast = useCallback(() => setToast(null), []);

  return { toast, handleToggle, dismissToast };
}
