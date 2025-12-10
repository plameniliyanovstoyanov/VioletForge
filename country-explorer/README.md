## Country Explorer

React 18 + TypeScript application for exploring countries, starring favourites, and adding notes.
The app uses Redux Toolkit for Flux-style state management and a feature-based folder structure.

### Tech stack

- React 18 + TypeScript
- Redux Toolkit
- Vite
- Jest + React Testing Library

### Running the app

From the monorepo root:

```bash
npm install
npm run dev -w country-explorer
```

Then open the printed URL (typically `http://localhost:5173`).

### Running tests

```bash
npm test -w country-explorer
```

To run the end-to-end Playwright scenario:

```bash
npm run test:e2e -w country-explorer
```

### Architecture overview

- `src/app` – app shell and Redux store.
- `src/features`
  - `countries` – countries state (fetching, caching), selectors, country UI components.
  - `favourites` – favourite countries and notes, persisted to `localStorage`.
  - `ui` – view state such as filters, selected country and error banner visibility.
- `src/lib/api` – API client for `restcountries.com`.
- `src/components/layout` – layout components.

State is organised into three slices:

- `countriesSlice` – loaded countries, loading/error flags and simple caching.
- `favouritesSlice` – starred country codes + notes, with basic persistence.
- `uiSlice` – search term, region filter, selected country and details panel visibility.

The `useCountries` hook coordinates fetching and exposes loading/error/retry to the UI.
Filtered countries and selected country are derived through memoised selectors to prevent
unnecessary re-renders when search or filter values change.

### UX details

- Dark, purple-accented UI with card-based country layout.
- Responsive grid (auto-fit cards).
- Side details panel (lazy loaded) showing:
  - Large flag
  - Capital, population, languages, currencies
  - Favourite toggle and a note textarea.
- Error banner with dismiss + retry behaviour.
- Pagination via “Load more” (20 countries per batch).

Playwright is used for the single E2E flow because it bundles a lightweight test runner and good
TypeScript support, and it can spin up the Vite dev server for us without extra wiring or Cypress-style setup.

### Trade-offs and next steps

- Countries are cached in memory for the session; long-lived caching or SWR-style
  revalidation could be added.
- `localStorage` persistence is intentionally minimal; adding versioning and migration
  logic would make it more robust.
- Only the most important scenarios are covered by tests; more component and edge-case
  coverage (e.g. accessibility, keyboard navigation) would be a good next step.


