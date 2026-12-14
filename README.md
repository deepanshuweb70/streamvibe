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
- Deploy to Vercel or Netlify by importing this folder and using `npm run build` with `dist` as the output directory. A public deployment, GitHub repository, Lighthouse report, and recorded walkthrough require the owner's hosting/source-control accounts and a real browser performance run.

## Suggested walkthrough

1. Browse the home feed, filter by a mood, and search for a creator.
2. Open a story, try the player controls, save/like it, and post a comment.
3. Visit Live, switch between rooms, and send a chat message.
4. Open Creator Studio, choose a video, add a title, and create a draft.
5. Switch the theme and resize to a phone width to see the responsive drawer.
