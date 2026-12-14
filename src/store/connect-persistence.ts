import type { Store, UnknownAction } from "@reduxjs/toolkit";

/** How one piece of the Redux state is saved to localStorage. */
export interface PersistenceConfig<State, Value> {
  key: string;
  select: (state: State) => Value;
  parse: (raw: string | null) => Value;
  serialize: (value: Value) => string;
  /** Action that puts a stored value into the store. */
  restore: (value: Value) => UnknownAction;
  /** Optional side effect run with the initial and every later value. */
  onChange?: (value: Value) => void;
}

/**
 * The single bridge between Redux and localStorage, shared by every
 * persisted slice. Client-only: call it from an effect, never while
 * rendering on the server.
 *
 * 1. Restores the stored value into the store.
 * 2. Writes every later change back to storage.
 * 3. Applies changes made in other tabs.
 *
 * Returns a cleanup function.
 */
export function connectPersistence<State, Value>(
  store: Store<State>,
  config: PersistenceConfig<State, Value>,
): () => void {
  const { key, select, parse, serialize, restore, onChange } = config;

  const read = (): Value => {
    try {
      return parse(window.localStorage.getItem(key));
    } catch {
      return parse(null);
    }
  };
  const write = (value: Value) => {
    try {
      window.localStorage.setItem(key, serialize(value));
    } catch {
      // Storage unavailable (private mode, quota): Redux still holds the value for this session.
    }
  };

  store.dispatch(restore(read()));
  let last = select(store.getState());
  onChange?.(last);
  write(last);

  const unsubscribe = store.subscribe(() => {
    const value = select(store.getState());
    if (value === last) return;
    last = value;
    onChange?.(value);
    write(value);
  });

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== key) return;
    store.dispatch(restore(read()));
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    unsubscribe();
    window.removeEventListener("storage", handleStorage);
  };
}
