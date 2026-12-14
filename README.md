# Tender Explorer

A bilingual (Arabic-first, English) web app for searching, filtering and shortlisting public tenders. Built with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS 4 as a frontend engineering assessment.

All tender data is **fictional** (`data/tenders.json`, 50 records, used exactly as provided).

## Features

- **Tender listing** at `/tenders` (`/` redirects there), 10 per page, with status badges, agency, region, deadline and estimated value.
- **Search** over tender titles in the *currently selected language*: case-insensitive, whitespace-tolerant, every term must match, and Arabic spelling variants/diacritics are unified (`انشاء` finds `إنشاء`).
- **Filters** for category, status and region, freely combinable, plus a **saved-only** view.
- **Sorting** by deadline, soonest or latest first.
- **Pagination** with dynamic page count; invalid or out-of-range `page` values are handled safely.
- **URL state**: search, filters, sort, saved-only and page all live in the query string, so views are shareable and survive refresh and back/forward. Any change other than the page resets to page 1.
- **Saved tenders** persisted in `localStorage`, deduplicated, restored after refresh, with a toast and a clear pressed state for feedback.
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
| TanStack Query | Server state: loading/error/retry, caching and de-duplication, with no hand-rolled `useEffect` fetching. |
| Recharts | Requested; responsive container, tooltips. |
| Lucide | Consistent icon set. |
| `useSyncExternalStore` + a tiny localStorage store | Language and saved tenders need no global state library. The server snapshot is the default, so hydration cannot mismatch. |
| Vitest | Fast unit tests for the pure pipeline. |

No Redux/Zustand: the only client state is URL params (read from the router), the locale, and saved ids.

## Architecture

```
data/tenders.json                    dataset (server only)
src/
  app/
    api/tenders/route.ts             GET /api/tenders
    tenders/page.tsx                 page composition (Suspense around the explorer)
    layout.tsx, providers.tsx        fonts, <html lang/dir>, QueryClient + locale providers
  features/tenders/
    types/                           Tender types and the category/status/region constants
    server/read-tenders.ts           reads + validates the JSON (server only)
    services/tenders-api.ts          client fetch wrapper (the only place that calls the API)
    utils/                           pure logic: query params, filter, sort, paginate, stats, pipeline
    hooks/                           useTendersQuery, useTenderQueryParams, useSavedTenders
    components/                      explorer, filters, card, list, pagination, chart, skeletons, toast
  components/{layout,ui}/            header, language switcher, shell; button, select, skeleton, state message
  contexts/locale-context.tsx        language state, `t()`, `lang`/`dir` sync
  i18n/{ar,en}.json, translate.ts    all UI strings + typed lookup
  lib/                               Intl formatters, date parsing, localStorage store
```

**Data pipeline.** `processTenders()` is the single path: `filter -> sort -> (category stats) -> paginate`. The list, pagination and chart all read its result, so they cannot disagree, and the chart is built from the pre-pagination set.

**API.** `GET /api/tenders` reads the file per request, validates its shape, and returns `{ data, meta: { total } }`. Failures return `500` with `{ error: { code, message } }`; other methods get `405`. The frontend never imports the JSON.

## Implementation decisions

- **Dataset is fetched on the client** through TanStack Query (as the brief asks for query-based fetching), so the server renders the shell and skeleton and the list appears after the fetch.
- **URL is the source of truth for filters.** The search box keeps a local draft and commits after 300 ms (or Enter/clear), replacing history entries so typing doesn't flood the back button. Other changes push history entries.
- **Search matching.** Terms are AND-ed; Arabic normalisation unifies alef forms, `ى/ي`, `ة/ه`, diacritics, tatweel and Arabic-Indic digits.
- **Sorting** puts missing/invalid deadlines last in both directions and breaks ties by id.
- **Chart in RTL.** SVG `text-anchor` flips under `dir="rtl"`, so the plot wrapper is forced to `dir="ltr"` and mirrored explicitly (reversed value axis, axis on the right). Tooltip content is rendered with the page direction. A visually hidden list exposes the same numbers to screen readers.
- **Arabic numerals and dates.** Arabic uses `ar-SA` with the Gregorian calendar (`-u-ca-gregory`), because `ar-SA` defaults to Umm al-Qura, which would disagree with the ISO dates in the data. Digits are Arabic-Indic, which is the locale default. Identifiers such as `TND-1001` stay Latin.
- **Status is taken from the data** (`open`, `closing_soon`, …) and not derived from deadlines, since the fictional dates are not consistent with a fixed "today".

## Assumptions

- `tenders.json` was not inside the project; it was found in `~/Downloads` (two byte-identical copies) and copied to `data/tenders.json` unchanged.
- "Saved tenders functionality" is implemented as per-card save/unsave plus a "Saved only" filter.
- The project sits inside a git repository rooted at the home directory (no commits, nothing tracked); a dedicated repository was initialised in the project folder.

## Verification performed

- `eslint`, `tsc --noEmit`, `next build` all pass; 75 unit tests pass (filtering incl. Arabic, sorting, pagination, URL parsing, saved ids, formatters, translation key parity).
- API checked with curl: 200 with 50 records, 405 for POST, 500 with JSON error when the data file is missing.
- In Chrome: combined filters and search (counts cross-checked against the raw JSON), sorting, pagination, invalid `page`/`category` params, save/unsave and persistence after reload, language switch and persistence, chart counts changing with filters, empty state, error state followed by a successful Retry, and no horizontal overflow at 360, 768 and 1280 px (layout checked at 360 px in both languages).

## Known limitations

- **Flash of Arabic for English users.** The server always renders Arabic; a stored English preference is applied after hydration. A cookie-based locale would remove this at the cost of making the shell dynamic.
- Saved tenders are per-browser (no accounts, no sync).
- The page `<title>` is bilingual until the client applies the selected language.
- Tablet layout was checked for overflow only, not designed separately beyond the `sm`/`md` breakpoints.
- Not verified: screen-reader behaviour, full keyboard-only walkthrough, browsers other than Chrome, and automated component or end-to-end tests (only pure-logic unit tests exist).
- Page changes rely on Next's default scroll restoration for the same route and were not tuned.

## With more time

- Component and Playwright tests for the filter, RTL and persistence flows.
- Cookie-based locale to eliminate the language flash.
- Server-side prefetch of tenders with `HydrationBoundary` for a faster first paint.
- Click a chart bar to filter by category; per-tender detail view.
- Dedicated tablet layout and an accessibility audit with assistive tech.

## Time spent

Roughly 4-5 hours of equivalent engineering effort. This was built with AI assistance, so that figure is an estimate rather than a measured number.
