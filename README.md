# Pulse · Music library and player

[**Open the player ↗**](https://khushal-narsaria.github.io/Spotify-Clone/) · [Try it without a backend](#try-it-without-a-backend) · [Highlights](#highlights) · [Portfolio](https://khushal-narsaria.github.io/)

Choose a track, change the playback position and try the library at phone width. The hosted player includes demo tracks and runs without a Supabase account.

**A full-stack music streaming app: Next.js 14 App Router on the front, Supabase for auth, Postgres and file storage.**

[![CI](https://github.com/Khushal-Narsaria/Spotify-Clone/actions/workflows/ci.yml/badge.svg)](https://github.com/Khushal-Narsaria/Spotify-Clone/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ecf8e?logo=supabase&logoColor=white)
![Playwright](https://img.shields.io/badge/tested_with-Playwright-2ead33?logo=playwright&logoColor=white)

![Pulse desktop music library](docs/screenshots/desktop.png)

<p>
  <img src="docs/screenshots/mobile.png" width="240" alt="Pulse on a 375 px phone">
  <img src="docs/screenshots/tablet.png" width="340" alt="Pulse on a 768 px tablet">
</p>

## Highlights

| | |
|---|---|
| Playback | A docked player bar (use-sound / Howler.js) with play, pause, skip back and forward, volume and mute. Starts from any song grid, search result, liked list or library entry. |
| Your music | Upload an MP3 and a cover. Supabase Storage keeps the files and the track lists under *Your Library*. |
| Likes | A heart on every track. Liked songs get their own page. |
| Search | Title search, debounced, with the query in the URL so a result page can be bookmarked. |
| Accounts | Supabase Auth UI: email/password or OAuth. Row-level security protects each user's likes and uploads. |
| Any screen | Sidebar on desktop. On phones, header buttons replace it for Home, Search and Liked. |
| Accessibility | Labelled buttons for every control, a visible focus ring, and `prefers-reduced-motion` respected. |

## Try it without a backend

Set `NEXT_PUBLIC_DEMO_MODE=true` and the app swaps the Supabase client for an in-browser stand-in ([`libs/demo.ts`](spotify-clone/libs/demo.ts)). It provides a signed-in demo user and 8 bundled tracks (synthesized audio, generated covers), and it keeps likes in `localStorage`. Uploads are off in this mode. The GitHub Pages site is this build as a static export.

```bash
cd spotify-clone
npm install
NEXT_PUBLIC_DEMO_MODE=true npm run dev
```

## Connect your own Supabase project

1. In the Supabase SQL editor, run [`supabase/schema.sql`](spotify-clone/supabase/schema.sql). It sets up `users`, `songs` and `liked_songs` with RLS and the `songs` and `images` buckets.
2. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`: your project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: your anon key
3. `npm run dev` and open http://localhost:3000.

## How it fits together

```mermaid
flowchart TB
    subgraph Browser
      Pages[home / search / liked] --> Zustand[(player + modal stores)]
      Zustand --> Bar[player bar]
    end
    Pages -->|server components| Loaders[actions/getSongs*]
    Loaders --> DB[(Supabase Postgres, RLS)]
    Bar -->|public URLs| Files[(Supabase Storage)]
    DemoClient[demo client, DEMO_MODE] -.replaces Supabase.-> Pages
```

Folders: `app/` routes, `actions/` server loaders, `components/` UI, `hooks/` player and data hooks, `providers/` session, user and modal context, `libs/` demo client and helpers, `supabase/` schema, `e2e/` Playwright tests.

## Quality checks

```bash
npm run lint && npm run typecheck
npm run test:e2e     # boots `next dev` in demo mode on :3417
```

The end-to-end tests cover these flows: playing from the grid and from the sidebar library, liking a track and seeing it on Liked Songs, searching by title, and the mobile header navigation. They also capture the screenshots above at three widths and fail on any console error. GitHub Actions runs lint, the type check, a production build and these tests on every PR. A separate workflow publishes the demo to Pages from `main`.

## Known gaps

- The automated tests run against demo mode only. Real Supabase sign-in and uploads have been checked by hand only, not in CI.
- There is no shuffle, repeat or custom playlists.
- Pages can't run Next.js middleware, so the static build leaves out `middleware.ts`, which only refreshes Supabase sessions.
- Old commits contain a `node_modules` folder. Removing it would mean rewriting history, so it stays.

## Credits

The original codebase follows Code With Antonio's Next.js 13 Spotify-clone tutorial. The demo mode, the Pulse redesign, the accessibility fixes and the tests were added later. The demo tracks and covers were generated for this repo. This project is not affiliated with Spotify.

## Author

**Khushal Narsaria** · [Portfolio](https://khushal-narsaria.github.io/) · [LinkedIn](https://www.linkedin.com/in/khushal-narsaria/) · [GitHub](https://github.com/Khushal-Narsaria)
