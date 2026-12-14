# Tender Explorer

A bilingual (Arabic-first, English) web app for searching, filtering and shortlisting public tenders. Built with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS 4 as a frontend engineering assessment.

All tender data is **fictional** (`data/tenders.json`, 50 records, used exactly as provided).

## Features

- **Tender listing** at `/tenders` (`/` redirects there) and a **saved tenders page** at `/tenders/saved` that reuses the same cards, list and pagination., 10 per page, with status badges, agency, region, deadline and estimated value.
- **Search** over tender titles in the *currently selected language*: case-insensitive, whitespace-tolerant, every term must match, and Arabic spelling variants/diacritics are unified (`انشاء` finds `إنشاء`).
- **Filters** for category, status and region, freely combinable, plus a **saved-only** view.
- **Sorting** by deadline, soonest or latest first.
- **Pagination** with dynamic page count; invalid or out-of-range `page` values are handled safely.
- **URL state**: search, filters, sort, saved-only and page all live in the query string, so views are shareable and survive refresh and back/forward. Any change other than the page resets to page 1.
- **Saved tenders** kept in a Redux slice (ids only), persisted in `localStorage`, deduplicated, restored after refresh and synced across pages and browser tabs, with a toast and a clear pressed state for feedback. The header badge counts only saved tenders that exist in the dataset.
- **Arabic (default) / English** switcher persisted across refreshes; `lang` and `dir` on `<html>` follow the language; the whole layout mirrors in RTL.
- **Category chart** (Recharts) counting the *filtered* dataset before pagination, with translated labels, tooltips (count and share) and an empty state.
- **Loading skeletons, empty state with reset, error state with a working Retry.**
- **Intl formatting** for numbers, SAR currency and dates.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run lint
npm run typecheck
npm test             # Vitest unit tests
```

## Technology choices

| Choice | Why |
| --- | --- |
| Next.js App Router | Required; route handler provides the mock API. `cacheComponents` was already enabled in the scaffold and is kept. |
| TypeScript (strict) | Domain unions (`TenderCategory`, `TenderStatus`, …) and typed translation keys catch mistakes at compile time. |
| Tailwind CSS 4 | Logical utilities (`ps/pe/ms/me/start/end`) and the `rtl:` variant make mirroring straightforward. |
| Redux Toolkit | Global client state (saved tender ids) in a typed slice shared by every page. |
| RTK Query | Server state: loading/error/retry, caching and request de-duplication for `GET /api/tenders`, with no hand-rolled `useEffect` fetching. One data layer only: there is no TanStack Query. |
| Recharts | Requested; responsive container, tooltips. |
| Lucide | Consistent icon set. |
| `useSyncExternalStore` + a tiny localStorage store | The language preference only needs a small external store, so it stays outside Redux. The server snapshot is the default, so hydration cannot mismatch. |
| Vitest | Fast unit tests for the pure pipeline. |

No Zustand. Client state is split by purpose: URL params for search/filters/sort/page, Context for the locale, Redux for saved ids, and RTK Query for server data.

## Architecture

```
data/tenders.json                    dataset (server only)
src/
  app/
    api/tenders/route.ts             GET /api/tenders
    tenders/page.tsx                 all tenders (Suspense around the explorer)
    tenders/saved/page.tsx           saved tenders
    layout.tsx, providers.tsx        fonts, <html lang/dir>, QueryClient + locale providers
  features/tenders/
    types/                           Tender types and the category/status/region constants
    server/read-tenders.ts           reads + validates the JSON (server only)
    services/tenders-api.ts          RTK Query `tendersApi` (the only place that calls the API)
    store/                           saved-tenders slice, selectors and localStorage persistence
    utils/                           pure logic: query params, filter, sort, paginate, stats, pipeline
    hooks/                           useTendersQuery, useTenderQueryParams, useSavedTenders, useSaveFeedback
    components/                      explorer, filters, card, list, pagination, chart, skeletons, toast
  components/{layout,ui}/            header, language switcher, shell; button, select, skeleton, state message
  store/                             makeStore, typed hooks, StoreProvider
  contexts/locale-context.tsx        language state, `t()`, `lang`/`dir` sync
  i18n/{ar,en}.json, translate.ts    all UI strings + typed lookup
  lib/                               Intl formatters, date parsing, localStorage store
```

**Data pipeline.** `processTenders()` is the single path: `filter -> sort -> (category stats) -> paginate`. The list, pagination and chart all read its result, so they cannot disagree, and the chart is built from the pre-pagination set.

**Redux and RTK Query.**
- `store/make-store.ts` builds a store per provider instance (never a module singleton) from two reducers: the RTK Query `tendersApi` and the `savedTenders` slice. `store/hooks.ts` exports typed `useAppDispatch`, `useAppSelector`, `useAppStore`.
- `tendersApi` uses `fetchBaseQuery({ baseUrl: "/api" })` wrapped in `retry` (one retry), one `getTenders` endpoint, and a 5-minute `keepUnusedDataFor`. Components use the small `useTendersQuery` facade, so loading, error and retry behave as before; both pages share one cached request.
- The `savedTenders` slice holds `{ ids, hydrated }` with `saveTender`, `unsaveTender` and `savedTendersRestored`. It is empty on the server and during the first client render, so there is no hydration mismatch. After mount, `StoreProvider` calls `connectSavedTendersPersistence`, which restores ids from `localStorage` (same key as before, so existing data survives), writes every later change back (only once hydrated, so an empty state can never overwrite stored data), and applies changes from other tabs. `localStorage` is never touched during server rendering.

**API.** `GET /api/tenders` reads the file per request, validates its shape, and returns `{ data, meta: { total } }`. Failures return `500` with `{ error: { code, message } }`; other methods get `405`. The frontend never imports the JSON.

## Implementation decisions

- **Dataset is fetched on the client** through RTK Query, so the server renders the shell and skeleton and the list appears after the fetch.
- **URL is the source of truth for filters.** The search box keeps a local draft and commits after 300 ms (or Enter/clear), replacing history entries so typing doesn't flood the back button. Other changes push history entries.
- **Search matching.** Terms are AND-ed; Arabic normalisation unifies alef forms, `ى/ي`, `ة/ه`, diacritics, tatweel and Arabic-Indic digits.
- **Sorting** puts missing/invalid deadlines last in both directions and breaks ties by id.
- **Chart in RTL.** SVG `text-anchor` flips under `dir="rtl"`, so the plot wrapper is forced to `dir="ltr"` and mirrored explicitly (reversed value axis, axis on the right). Tooltip content is rendered with the page direction. A visually hidden list exposes the same numbers to screen readers.
- **Arabic numerals and dates.** Arabic uses `ar-SA` with the Gregorian calendar (`-u-ca-gregory`), because `ar-SA` defaults to Umm al-Qura, which would disagree with the ISO dates in the data. Digits are Arabic-Indic, which is the locale default. Identifiers such as `TND-1001` stay Latin.
- **Redux in a Cache Components app.** Next rejects `Math.random()` while rendering during prerender, and Redux's `combineReducers` calls it. The root reducer is therefore built once at module load rather than inside `makeStore`. Sharing the reducer function is safe; only state is per store.
- **Saved page** reads the same RTK Query cache and runs the same `processTenders` pipeline with `savedOnly`, so it cannot drift from `/tenders`. It waits for `hydrated` before deciding the list is empty.
- **Status is taken from the data** (`open`, `closing_soon`, …) and not derived from deadlines, since the fictional dates are not consistent with a fixed "today".

## Assumptions

- `tenders.json` was not inside the project; it was found in `~/Downloads` (two byte-identical copies) and copied to `data/tenders.json` unchanged.
- "Saved tenders functionality" is implemented as per-card save/unsave plus a "Saved only" filter.
- The project sits inside a git repository rooted at the home directory (no commits, nothing tracked); a dedicated repository was initialised in the project folder.

## Verification performed

- `eslint`, `tsc --noEmit`, `next build` all pass; 75 unit tests pass (filtering incl. Arabic, sorting, pagination, URL parsing, saved ids, formatters, translation key parity).
- API checked with curl: 200 with 50 records, 405 for POST, 500 with JSON error when the data file is missing.
- RTK Query migration, checked on the production build in Chrome: one API request shared by both pages, error state after the retry, and Retry issuing a new request that recovers; saving on `/tenders` shows on `/tenders/saved` (client-side navigation, no reload), unsaving there is reflected back on `/tenders`, and both survive a refresh; empty saved state links back to the list.
- In Chrome: combined filters and search (counts cross-checked against the raw JSON), sorting, pagination, invalid `page`/`category` params, save/unsave and persistence after reload, language switch and persistence, chart counts changing with filters, empty state, error state followed by a successful Retry, and no horizontal overflow at 360, 768 and 1280 px (layout checked at 360 px in both languages).

## Known limitations

- **Flash of Arabic for English users.** The server always renders Arabic; a stored English preference is applied after hydration. A cookie-based locale would remove this at the cost of making the shell dynamic.
- Saved tenders are per-browser (no accounts). Ids of tenders that no longer exist stay in storage but are ignored by the badge and the saved page.
- With Cache Components, Next keeps the previous route mounted but hidden after client-side navigation, so both pages stay subscribed to the store.
- The page `<title>` is bilingual until the client applies the selected language.
- Tablet layout was checked for overflow only, not designed separately beyond the `sm`/`md` breakpoints.
- Not verified: screen-reader behaviour, full keyboard-only walkthrough, browsers other than Chrome, and automated component or end-to-end tests (only pure-logic unit tests exist).
- Page changes rely on Next's default scroll restoration for the same route and were not tuned.

## With more time

- Tests for the RTK Query endpoint and the persistence module against a mocked `localStorage` (today only the slice reducer is unit-tested), plus component and Playwright tests for the filter, RTL and persistence flows.
- Cookie-based locale to eliminate the language flash.
- Server-side prefetch of tenders with `HydrationBoundary` for a faster first paint.
- Click a chart bar to filter by category; per-tender detail view.
- Dedicated tablet layout and an accessibility audit with assistive tech.

## Time spent

Roughly 4-5 hours of equivalent engineering effort. This was built with AI assistance, so that figure is an estimate rather than a measured number.
