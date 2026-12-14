import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { tendersApi } from "@/features/tenders/services/tenders-api";
import { savedTendersReducer } from "@/features/tenders/store/saved-tenders-slice";

/**
 * Built once at module load, not inside `makeStore`. Redux's `combineReducers`
 * probes each reducer with a random action type (`Math.random()`), and Next.js
 * (Cache Components) rejects `Math.random()` while a component renders during
 * prerender. The reducer is a pure function, so sharing it is safe; only the
 * *state* is per store.
 */
const rootReducer = combineReducers({
  [tendersApi.reducerPath]: tendersApi.reducer,
  savedTenders: savedTendersReducer,
});

/**
 * Store factory. A new store is created per provider instance (never a
 * module-level singleton) so state is never shared between server requests.
 */
export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(tendersApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
