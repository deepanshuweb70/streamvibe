# StreamVibe

A responsive React streaming platform UI prototype built with React 18 and Vite. The experience uses a small, local demo catalogue so the app can be explored without an account or backend.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production bundle, run `npm run build`; to preview that bundle locally, run `npm run preview`. The unit suite is available with `npm test`.

## What is included

- Home discovery feed with category chips, search, featured story, video cards, and empty/loading states.
- Watch page with an HTML5 video element, play/pause, seek, volume, quality selector, fullscreen, comments, likes, saves, and suggested videos.
- Live page with stream selection and a simulated, self-scrolling chat. Chat messages are kept in component state only.
- Creator Studio with example analytics, a video library, title editing and deletion, file selection, and a simulated upload progress flow that saves drafts in local browser storage.
- Site-wide light/dark theme, responsive mobile navigation, and layouts for mobile, tablet, and desktop.
- Vitest and Testing Library checks for the chat composer and player controls.

## Project map

```text
src/
  data.js          Demo videos, comments, categories, and chat seed
  store.js         Zustand theme, saved-video, and like state
  main.jsx         Routes, layout, discovery, player, chat, watch, live, and studio
  styles.css       Theme tokens, components, and responsive breakpoints
  components.test.jsx  Player and chat component tests
```

## Architecture and data flow

```mermaid
flowchart TD
  BrowserRouter --> AppShell
  AppShell --> Home[Home / discovery]
  AppShell --> Watch[Watch / video]
  AppShell --> Live[Live room]
  AppShell --> Studio[Creator studio]
  Home --> ReactQuery[React Query demo catalogue]
  ReactQuery --> VideoCards
  Watch --> Player[HTML5 player controls]
  Watch --> Chat[Mock live chat]
  Live --> Player
  Live --> Chat
  Studio --> LocalStorage[Browser local storage]
  AppShell --> Zustand[Zustand: theme, likes, saves]
```

## Demo notes

- The catalogue, viewer counts, analytics, chat arrivals, and upload progress are sample UI data. This repository does not include a streaming server, account system, or persistent chat service.
- The player points to a public sample MP4 and uses one source for each quality label; the selector demonstrates the UI state but does not switch encodes.
- Video thumbnails are loaded from Unsplash. An internet connection is needed for these remote images, the sample video, and the optional Google font.
- Upload selection and progress are simulated. The file is not transmitted or stored; only draft metadata is retained in this browser.
- The source is available on the [`codex/streamvibe-ui` GitHub branch](https://github.com/deepanshuweb70/streamvibe/tree/codex/streamvibe-ui). A GitHub Actions workflow builds and publishes this branch to [GitHub Pages](https://deepanshuweb70.github.io/streamvibe/) after Pages is enabled for the repository. Vercel and Netlify configuration is also included.
- `npm run build` and `npm test` are the local release checks. Responsive layout was checked at 375px, 768px, and 1440px; none of those viewports produced horizontal page overflow.
- A Lighthouse report and recorded walkthrough are not included yet. Lighthouse could not start Chrome in the current environment, so no performance score is claimed.
- The five-minute recording outline is in [`DEMO_SCRIPT.md`](./DEMO_SCRIPT.md).

## Deploy

GitHub Pages deployment is configured in `.github/workflows/deploy-pages.yml`; it uses `/streamvibe/` as the asset and router base, creates an SPA fallback page, and publishes on pushes to `codex/streamvibe-ui`. The first run may require enabling Pages in repository settings. This folder also includes `vercel.json` and `netlify.toml` for alternate hosts; use `npm run build` and `dist`.

## Suggested walkthrough

1. Browse the home feed, filter by a mood, and search for a creator.
2. Open a story, try the player controls, save/like it, and post a comment.
3. Visit Live, switch between rooms, and send a chat message.
4. Open Creator Studio, choose a video, add a title, and create a draft.
5. Switch the theme and resize to a phone width to see the responsive drawer.
