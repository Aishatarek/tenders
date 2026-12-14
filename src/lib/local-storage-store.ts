export interface LocalStorageStore<T> {
  subscribe: (onChange: () => void) => () => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  set: (next: T) => void;
}

interface StoreOptions<T> {
  key: string;
  /** Value used on the server, before hydration, and when nothing is stored. */
  fallback: T;
  parse: (raw: string | null) => T;
  serialize: (value: T) => string;
}

/**
 * A `useSyncExternalStore`-compatible store backed by localStorage.
 *
 * - The server snapshot is always `fallback`, so SSR and the first client
 *   render agree and hydration cannot mismatch.
 * - Snapshots are cached per raw string, so they are referentially stable.
 * - Changes from other tabs (`storage` events) are picked up.
 * - If storage is unavailable (private mode, quota), the value still works
 *   in memory for the lifetime of the page.
 */
export function createLocalStorageStore<T>({
  key,
  fallback,
  parse,
  serialize,
}: StoreOptions<T>): LocalStorageStore<T> {
  const listeners = new Set<() => void>();
  let memoryRaw: string | null = null;
  let cachedRaw: string | null | undefined;
  let cachedValue: T = fallback;

  function readRaw(): string | null {
    try {
      return window.localStorage.getItem(key) ?? memoryRaw;
    } catch {
      return memoryRaw;
    }
  }

  function getSnapshot(): T {
    const raw = readRaw();
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedValue = parse(raw);
    }
    return cachedValue;
  }

  function notify() {
    listeners.forEach((listener) => listener());
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === null || event.key === key) notify();
  }

  return {
    getSnapshot,
    getServerSnapshot: () => fallback,
    subscribe(onChange) {
      listeners.add(onChange);
      if (listeners.size === 1) window.addEventListener("storage", handleStorage);
      return () => {
        listeners.delete(onChange);
        if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
      };
    },
    set(next) {
      const raw = serialize(next);
      memoryRaw = raw;
      try {
        window.localStorage.setItem(key, raw);
      } catch {
        // Storage unavailable: keep the in-memory copy only.
      }
      notify();
    },
  };
}
