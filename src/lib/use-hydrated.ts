"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False while React is hydrating server HTML, true afterwards (and on later
 * client renders). Browser-only state (saved ids, language) is held back
 * until then so the first client render matches the server HTML, even when
 * a streamed boundary hydrates after the store has already restored storage.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
