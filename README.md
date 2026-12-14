# Tender Explorer

A bilingual (Arabic-first, English) web app for searching, filtering and shortlisting public tenders. Built with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS 4 as a frontend engineering assessment.

All tender data is **fictional** (`data/tenders.json`, 50 records, used exactly as provided).

## Features

- **Tender listing** at `/tenders` (`/` redirects there via `next.config.ts`) and a **saved tenders page** at `/tenders/saved` that reuses the same cards, list and pagination., 10 per page, with status badges, agency, region, deadline and estimated value.
- **Search** over tender titles in the *currently selected language*: case-insensitive, whitespace-tolerant, every term must match, and Arabic spelling variants/diacritics are unified (`انشاء` finds `إنشاء`).
- **Filters** for category, status and region, freely combinable, plus a **saved-only** view.
- **Sorting** by deadline, soonest or latest first.
- **Pagination** with dynamic page count; invalid or out-of-range `page` values are handled safely.
- **URL state**: search, filters, sort, saved-only and page all live in the query string, so views are shareable and survive refresh and back/forward. Any change other than the page resets to page 1.
- **Saved tenders** kept in a Redux slice (ids only), persisted in `localStorage`, deduplicated, restored after refresh and synced across pages and browser tabs, with a toast and a clear pressed state for feedback. The header badge counts only saved tenders that exist in the dataset.
- **Arabic (default) / English** switcher persisted across refreshes; `lang` and `dir` on `<html>` follow the language; the whole layout mirrors in RTL.
- **Two charts** (Chart.js): tenders by category (doughnut) and by status (bars), both counting the *filtered* dataset before pagination, with translated labels, tooltips and an empty state.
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

## Design

A soft lavender dashboard: a sidebar, a hero with the search box, summary cards, then a grid of tender cards.

- **Layout.** The sidebar sits on the start side (right in Arabic, left in English) and is hidden below `lg`; on phones the All/Saved tabs above the results do the navigation. A top bar holds the language select.
- **Summary cards and charts** are computed from the *filtered* tenders (`summarizeTenders`, `countByCategory`, `countByStatus`), so they follow the filters. Charts sit side by side, then search and filters side by side. The canvases are decorative (`aria-hidden`); the doughnut has an HTML legend and the bars a visually hidden list with the same numbers.
- **Cards.** The dataset has no images, so each card shows a coloured category tile with an icon instead of a photo. "View details" opens a native `<dialog>` with the full description.
- **Tokens.** One violet brand colour, white cards and soft shadows, all in `src/app/globals.css`; IBM Plex Sans Arabic for both languages. Category colours live in `category-theme.ts`.

## Server rendering and SEO

`/tenders` is rendered on the server with its tenders in the HTML, for every filtered or paginated URL (`?status=open&page=2`), so crawlers and slow clients get real content, not a skeleton.

- The page awaits `searchParams` and reads the data with a cached `getTenders()` (`"use cache"`, `cacheLife("minutes")`), inside a Suspense boundary.
- `TendersSeed` puts those tenders into the RTK Query cache before the explorer renders, so the client does not refetch on load. Retry and refetching still call `GET /api/tenders`.
- Saved ids and the chosen language only exist in the browser, so the server HTML is always Arabic with nothing saved. `useHydrated()` makes the first client render match that, and the stored values apply right after.
- `/tenders/saved` is personal, so it is `noindex`.

## Technology choices

| Choice | Why |
| --- | --- |
| Next.js App Router | Required; route handler provides the mock API. `cacheComponents` was already enabled in the scaffold and is kept. |
| TypeScript (strict) | Domain unions (`TenderCategory`, `TenderStatus`, …) and typed translation keys catch mistakes at compile time. |
| Tailwind CSS 4 | Logical utilities (`ps/pe/ms/me/start/end`) and the `rtl:` variant make mirroring straightforward. |
| Redux Toolkit | Global client state (saved tender ids) in a typed slice shared by every page. |
| RTK Query | Server state: loading/error/retry, caching and request de-duplication for `GET /api/tenders`, with no hand-rolled `useEffect` fetching. One data layer only: there is no TanStack Query. |
| Chart.js | Charts drawn on canvas after mount (never on the server), with only the used parts registered. |
| Lucide | Consistent icon set. |
| Vitest | Fast unit tests for the pure pipeline. |

No Zustand and no React Context. Two places hold state: the **URL** for search/filters/sort/page (shareable, survives refresh), and **Redux** for everything else (language, saved ids, and the RTK Query cache).

## Architecture

```
data/tenders.json                    dataset (server only)
src/
  app/                               routes only
    api/tenders/route.ts             GET /api/tenders
    tenders/page.tsx                 all tenders
    tenders/saved/page.tsx           saved tenders
    layout.tsx                       fonts, <html lang/dir>, <StoreProvider>
  store/                             Redux wiring (no business logic)
    base-api.ts                      the single RTK Query API (transport only)
    make-store.ts                    root reducer + store factory
    connect-persistence.ts           the one Redux <-> localStorage bridge, used by every persisted slice
    hooks.ts, store-provider.tsx     typed hooks, <Provider>
  features/                          every feature has the same layout:
    tenders/                         tender data + listing UI
      components/                    shared by both pages: card, details dialog, list, pagination, toolbar, status badge, error state, skeleton
      views/explorer/                only the /tenders page: explorer, hero, search input, stats, chart, filters
      views/saved/                   only the /tenders/saved page
      hooks/                         useTendersQuery, useTenderQueryParams, useSavedCount
      services/                      api.ts (RTK Query endpoints, injected into baseApi), server.ts (reads + validates the JSON for the API route)
      utils/                         query-params.ts (URL state), pipeline.ts (filter/sort/stats), paginate.ts
      types.ts                       Tender types and category/status/region constants
    saved-tenders/                   everything about saving a tender
      components/                    save button, toast
      hooks/                         useSavedTenders, useSaveFeedback
      services/                      localStorage persistence config
      store/                         Redux slice (ids only) + selectors
      utils/                         saved-ids parsing
      index.ts                       the feature's public API
    locale/                          language
      hooks/                         useLocale() (locale, dir, t)
      services/                      localStorage persistence + <html lang/dir> sync
      store/                         Redux slice
      index.ts
  components/{layout,ui}/            header, language switcher, shell; button, select, skeleton, state message
  i18n/                              ar.json, en.json, typed translate()
  hooks/                             reusable hooks: usePagination, useDebouncedSearch
  lib/                               Intl formatters, date parsing, pagination maths, useHydrated
```

**Data pipeline.** `processTenders()` is the single path: `filter -> sort -> (category stats) -> paginate`. The list, pagination and chart all read its result, so they cannot disagree, and the chart is built from the pre-pagination set.

**Redux and RTK Query.**
- **One API, many injections.** `store/base-api.ts` creates the only RTK Query API (`fetchBaseQuery` on `/api`, one retry, 5-minute cache) with no endpoints. Each feature adds its own with `baseApi.injectEndpoints`; `features/tenders/api.ts` injects `getTenders`. A new feature (e.g. tender details) adds an `api.ts` of its own and touches nothing in `store/`.
- **One slice per feature.** `saved-tenders` owns its slice, selectors and persistence. `store/make-store.ts` only combines `baseApi.reducer` and the feature reducers; it holds no logic. Typed `useAppDispatch` / `useAppSelector` / `useAppStore` live in `store/hooks.ts`.
- **Facades.** Components use `useTendersQuery` and `useSavedTenders` rather than the raw Redux/RTK hooks, so they depend on a small stable shape.
- **Persistence.** The language and the saved ids are persisted by the same helper, `store/connect-persistence.ts`; each slice only supplies a small config (key, parse, serialize, restore action). `StoreProvider` connects them in an effect after mount: it restores the stored value, writes every later change back, and applies changes from other tabs. `localStorage` is never touched during server rendering. Saved ids use the same key as before, so existing data survives. Applying a language also sets `<html lang dir>` and the page title.
- **Hydration.** Both slices start with defaults (Arabic, no saved ids) on the server and on the first client render, so hydration always matches; stored values arrive right after mount.
- **Dependency direction:** `tenders` imports `saved-tenders` (never the reverse), and features import `store/` only for hooks and `baseApi`.

**API.** `GET /api/tenders` reads the file per request, validates its shape, and returns `{ data, meta: { total } }`. Failures return `500` with `{ error: { code, message } }`; other methods get `405`. The frontend never imports the JSON.

## Implementation decisions

- **Dataset is fetched on the client** through RTK Query, so the server renders the shell and skeleton and the list appears after the fetch.
- **URL is the source of truth for filters.** The search box keeps a local draft and commits after 300 ms (or Enter/clear), replacing history entries so typing doesn't flood the back button. Other changes push history entries.
- **Search matching.** Terms are AND-ed; Arabic normalisation unifies alef forms, `ى/ي`, `ة/ه`, diacritics, tatweel and Arabic-Indic digits.
- **Sorting** puts missing/invalid deadlines last in both directions and breaks ties by id.
- **Charts in RTL.** Canvases draw left-to-right, so the doughnut wrapper is `dir="ltr"` and the bar chart mirrors itself (reversed category axis, value axis on the right) in Arabic. Legends follow the page direction.
- **Arabic numerals and dates.** Arabic uses `ar-SA` with the Gregorian calendar (`-u-ca-gregory`), because `ar-SA` defaults to Umm al-Qura, which would disagree with the ISO dates in the data. Digits are Arabic-Indic, which is the locale default. Identifiers such as `TND-1001` stay Latin.
- **Redux in a Cache Components app.** Next rejects `Math.random()` while rendering during prerender, and Redux's `combineReducers` calls it. The root reducer is therefore built once at module load rather than inside `makeStore`. Sharing the reducer function is safe; only state is per store.
- **Saved page** reads the same RTK Query cache and runs the same `processTenders` pipeline with `savedOnly`, so it cannot drift from `/tenders`. It waits for `hydrated` before deciding the list is empty.
- **Status is taken from the data** (`open`, `closing_soon`, …) and not derived from deadlines, since the fictional dates are not consistent with a fixed "today".

## Assumptions

- `tenders.json` was not inside the project; it was found in `~/Downloads` (two byte-identical copies) and copied to `data/tenders.json` unchanged.
- "Saved tenders functionality" is implemented as per-card save/unsave (heart) plus a `/tenders/saved` page (a `?saved=1` URL param still works but has no UI).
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
- Click a chart slice to filter by category.
- Dedicated tablet layout and an accessibility audit with assistive tech.

## Time spent

Roughly 4-5 hours of equivalent engineering effort. This was built with AI assistance, so that figure is an estimate rather than a measured number.
