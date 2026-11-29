# 04-react-query

Movie search app (GoIT Homework №3): TMDB search with **TanStack Query** for server state and **React Paginate** for paged results. Built with React, TypeScript, and Vite.

## Features

- Search movies via TMDB API
- Loading, error, and empty states
- Movie details modal
- Paginated search results (`page` query param, `total_pages` from API)
- `QueryClient` configured in `src/main.tsx`; data fetching in `App` via `useQuery`

## Tech

- [Vite](https://vite.dev/) + React 19 + TypeScript
- [TanStack Query](https://tanstack.com/query/latest)
- [axios](https://axios-http.com/)
- [react-paginate](https://github.com/AdeleD/react-paginate)
- CSS Modules, [modern-normalize](https://github.com/sindresorhus/modern-normalize)

## Setup

1. Install dependencies:

   ```bash
   bun install
   ```

2. Add a TMDB Bearer token to `.env` in the project root ([TMDB docs](https://developer.themoviedb.org/docs/getting-started)):

   ```env
   VITE_TMDB_TOKEN=your_bearer_token_here
   ```

   Do not commit `.env`.

3. Run the dev server:

   ```bash
   bun run dev
   ```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `bun run dev`     | Development server       |
| `bun run lint`    | ESLint                   |
| `bun run build`   | Typecheck + production build |
| `bun run format`  | Prettier on `src/`       |
| `bun run preview` | Preview production build |

## Deploy (Vercel)

1. Connect the GitHub repository.
2. Set environment variable `VITE_TMDB_TOKEN` (same value as locally).
3. Build command: `bun run build` (or `npm run build`); output directory: `dist`.

After pushing changes, wait a few minutes before submitting the homework so GitHub/Vercel can update.