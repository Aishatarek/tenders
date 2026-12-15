import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: retry(
    fetchBaseQuery({ baseUrl: "/api", timeout: 10_000, headers: { Accept: "application/json" } }),
    { maxRetries: 1 },
  ),
  // Data is mostly static: keep it cached for a while after the last subscriber leaves.
  keepUnusedDataFor: 300,
  refetchOnFocus: false,
  endpoints: () => ({}),
});
