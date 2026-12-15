import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { savedTendersReducer } from "@/features/saved-tenders/store/saved-tenders-slice";
import { baseApi } from "./base-api";

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  savedTenders: savedTendersReducer,
});

export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
