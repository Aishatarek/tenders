import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { localeReducer } from "@/features/locale/store/locale-slice";
import { savedTendersReducer } from "@/features/saved-tenders/store/saved-tenders-slice";
import { baseApi } from "./base-api";

/**
 * Built once at module load, not inside `makeStore`. Redux's `combineReducers`
 * probes each reducer with a random action type (`Math.random()`), and Next.js
 * (Cache Components) rejects `Math.random()` while a component renders during
 * prerender. The reducer is a pure function, so sharing it is safe; only the
 * *state* is per store.
 */
const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  locale: localeReducer,
  savedTenders: savedTendersReducer,
});

/** A new store per provider instance (never a module singleton), so state is never shared between requests. */
export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
