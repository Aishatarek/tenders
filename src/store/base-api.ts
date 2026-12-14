import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";

/**
 * The one RTK Query API for the whole app. It defines the transport only
 * (base URL, retry policy, cache lifetime); each feature adds its own
 * endpoints with `baseApi.injectEndpoints(...)`.
 */
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: retry(
    fetchBaseQuery({ baseUrl: "/api", headers: { Accept: "application/json" } }),
    { maxRetries: 1 },
  ),
  // Data is mostly static: keep it cached for a while after the last subscriber leaves.
  keepUnusedDataFor: 300,
  refetchOnFocus: false,
  endpoints: () => ({}),
});
