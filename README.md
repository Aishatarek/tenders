# Tender Explorer

A bilingual (Arabic / English) web app for browsing government tenders, finding the ones that fit your business, and saving the ones you want to bid on. The 50 tenders in `data/tenders.json` are fictional and used exactly as provided.

## Features

- Tender list at `/tenders` (10 per page) with search, filters (category, status, region) and sorting by deadline.
- Search matches the title in the current language, ignores case and extra spaces, and treats Arabic spelling variants and diacritics as equal (`انشاء` finds `إنشاء`).
- Summary cards and two charts (by category, by status) that follow the filters.
- Save tenders with a heart. They are listed on `/tenders/saved` and kept after a refresh and across browser tabs.
- Arabic by default, English on demand. The whole layout mirrors in Arabic, and numbers, currency and dates follow the language.
- Search, filters, sort and page live in the URL, so every view can be shared.
- Loading, empty and error states, with Retry.
- SEO basics: page title and description, `robots.txt`, `sitemap.xml`, canonical and Open Graph tags. The tender list itself is loaded in the browser, so it is not in the server HTML.
- Works from 320 px phones (bottom navigation) to desktop (sidebar).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

Also: `npm run build && npm start`, `npm run lint`, `npm run typecheck`, `npm test`.

The browser loads the tenders from `GET /api/tenders`. Set `NEXT_PUBLIC_SITE_URL` to your real domain (for example `https://your-app.vercel.app`) so `robots.txt`, `sitemap.xml` and the canonical URLs use it. Without it they fall back to the Vercel production domain, or are left out locally.

## Technology choices

| Choice | Why |
| --- | --- |
| Next.js 16 (App Router) + strict TypeScript | App Router layouts and metadata, a route handler for the mock API, and typed unions for categories, statuses and translation keys. |
| Tailwind CSS 4 | Logical utilities (`ps`, `pe`, `start`, `end`) make right-to-left layouts mirror without extra rules. |
| Redux Toolkit + RTK Query | One store: a slice for saved ids, and RTK Query for loading, retry and caching of the tenders request. The page calls the API from the browser, so the loading, error and Retry states are real. |
| Chart.js | Charts drawn on canvas after mount, loaded lazily so they do not slow the first render. |
| Own `translate()` + JSON files | Two languages do not need an i18n library. The Arabic file is typed against the English one, so a missing key fails the build. |
| Vitest | Fast unit tests for the filter, sort and pagination logic, URL parsing, saved-tenders storage and the hooks. |

## How it works

- **Data.** `GET /api/tenders` reads `data/tenders.json` (cached for a few minutes) and returns `{ data, meta }`, or a `500` with an error body. The page fetches it with RTK Query: a skeleton while loading, an error screen with Retry if it fails, and the result cached in the store.
- **One pipeline.** `processTenders()` does filter, sort and pagination in one place. The list, pagination, summary and charts all read its result, so they cannot disagree. Charts count the filtered set before pagination.
- **State.** The URL holds search, filters, sort and page. Redux holds the saved ids, mirrored to `localStorage` and validated when read back.
- **Language.** Stored in a cookie and applied by `proxy.ts`, so the first response is already in the right language. `lang` and `dir` follow it.
- **Security.** Search text is cleaned (no control characters or `<>`, length capped), saved ids are validated, and the app sends a CSP, HSTS, `nosniff`, frame and referrer headers.
- **Charts in RTL.** Canvases draw left to right, so the doughnut stays LTR and the bar chart mirrors itself in Arabic.
- **Status** comes from the data (`open`, `closing_soon`, …) and is not derived from deadlines, because the fictional dates do not match a fixed "today".

## Structure

```
data/tenders.json            the dataset
src/app/                     routes: /tenders, /tenders/saved, /api/tenders, robots, sitemap
src/features/tenders/        explorer, saved view, cards, charts, data loading, pipeline
src/features/saved-tenders/  save button, toast, slice and localStorage sync
src/features/locale/         language provider and switcher logic
src/i18n/                    ar.json, en.json, translate(), routing
src/components/              layout (sidebar, top bar, mobile nav) and shared UI
src/hooks/, src/lib/         reusable hooks, formatting, pagination maths
```

## Limitations

- Saved tenders are per browser (no accounts). Ids of tenders that no longer exist are ignored.
- Not tested: screen readers, a full keyboard-only pass, browsers other than Chrome, and real devices.
- Tablet widths were checked for overflow, not designed separately.
- Unit tests cover the logic and hooks; there are no component or end-to-end tests.

## With more time

- Playwright tests for the filter, saved, language and RTL flows, and component tests for the cards and filters.
- A details page per tender instead of a dialog, so each tender has its own URL and can be indexed.
- Click a chart slice to filter by category.
- An accessibility audit with assistive technology, and a dedicated tablet layout.

## Time spent

About 4–5 hours.
