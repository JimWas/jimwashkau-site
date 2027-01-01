# Developer Documentation

This document is the working guide for future developers maintaining JimWashkau.com.

## Project Overview

JimWashkau.com is a single page React application with a manual route switch in `src/App.tsx`. It is not using React Router. Each standalone page is a React component that is selected based on `window.location.pathname`.

The homepage is also in `src/App.tsx`. It contains the top mission hero, product promo sections, iOS apps preview, support section, live telemetry map, capabilities, What's New preview, mission log list, modal log reader, and contact section.

## Radio

`/radio` uses `src/data/radioPlaylist.json` and `radioSchedule.ts` to calculate the current track and offset from a fixed UTC epoch. It loops the full playlist continuously. The browser synchronizes to `/api/radio-time` on Vercel; Vite previews fall back to the device clock. Expect approximate synchronization, not sample accurate playback, because buffering and background browser restrictions vary.

Audio is hosted at `https://github.com/JimWas/JimWashkauRadio` and pinned to a commit in `radioAudioBase`. To add recordings, upload them to that repository, measure each duration with ffprobe, update both playlist catalogs and the pinned commit together, add an entry to `src/data/radioUpdates.ts` (shown on `/radio`) and `src/data/siteUpdates.ts` / `CHANGELOG.md`, then rebuild the site. Do not put the MP3 library in the website repository. GitHub audio hosting is a prototype with no streaming availability guarantee.

No credentials are needed for public playback. Browsers require a user gesture to start audio. Pause stops local playback; Play rejoins the current station time, rather than resuming the paused position.

Run `npm run test:radio` to verify playlist durations, transitions, and loop timing.

The build runs `scripts/build-radio-preview.mjs` after Vite to create `dist/radio/index.html` with radio specific social tags. Vercel routes `/radio` and `/radio/` to this HTML before the SPA fallback. It uses the same compiled app assets but exposes metadata without JavaScript. The social image is `public/radio-social.png`. When changing global metadata in `index.html`, update the preview script as well; it fails the build if expected tags are missing.

## Guides

`/blog/houston-christmas-picnic-skyline` is a Houston picnic post with photographs, a map, crawlable HTML, JSON-LD, and sitemap coverage. Confirm park hours and holiday closures against official sources when updating that page.

`/houston-locals-guide` and `/texas-car-registration-guide` are standalone public guides. Each has a React page, crawlable HTML in the page preview build, JSON-LD, sitemap coverage, and Vercel rewrites for the canonical path plus a `/guides/...` alias. The Texas registration guide content lives in `src/data/texasCarRegistrationGuide.ts`. Confirm fees and county office rules against official TxDMV and county sources when updating that page.

## Screenshot Annotator

`/flagview` (alias `/FlagView`) is the FlagView multiview comparison tool. The standalone engine lives at `public/flagview/engine.html`. The React route iframes that document. MultiView has six channels (CH 01–06) with layouts for 3x2 Six, 2x2 Quad, 1+5 Focus, 1+3 Focus, Side-by-Side, and 1x1 Full. In both Focus layouts, CH 01 stays the large pane; selecting a side channel does not move it into that pane. Flag images load from FlagCDN SVGs for countries, territories, and the 50 U.S. states: ISO 3166-1 codes for countries and territories, and ISO 3166-2 codes such as `us-tx` for states. City flags use UN/LOCODE codes such as `ushou` and self-hosted SVGs under `public/flagview/flags/cities/`. The selector has All flags, Countries, States, and Cities filters. Region filters and the U.S. Cities, North America Cities, and Europe Cities filters stay available under those. The shipped set is 409 flags: 250 countries and territories, 50 state flags, and 109 city flags. City source and license records are in `public/flagview/flags/cities/sources.json`. The page is in sitemap and metadata.

`/markup` (alias `/MarkUp`) is the SnapMark screenshot annotator. The standalone tool lives at `public/markup/tool.html`. The React route loads that document as the full page so paste, drag-and-drop, and clipboard copy keep working. After an image loads, SnapMark can zoom from 50% to 1600% of the fitted view. Zoom controls sit at the top right; wheel, pinch, and `+` / `-` also zoom, and the percentage button or `0` fits again. Pan with overflow scroll, Space-drag, middle-drag, or a two-finger drag. Annotation coordinates still map from the displayed canvas, so drawing tools work while zoomed. Vercel rewrites both casings to `/markup/index.html`. The page is in sitemap and metadata, and the homepage top menu links it from Tools.

`/ChezCuriosity` (alias `/chezcuriosity`) is the Chez Curiosity: Sol Noir browser game. The self-contained game lives at `public/ChezCuriosity/game.html`. The React route loads that document as the full page so the canvas, controls, Web Audio jazz, and Google Fonts keep working. Vercel rewrites both casings and trailing-slash variants to `/ChezCuriosity/index.html`. The page is in sitemap and metadata.

The homepage top menu lives in `src/SiteNav.tsx`. Desktop keeps the existing links and adds a compact Tools dropdown. Below the `xl` breakpoint the same links, including every tool, open from a menu button.

## Development Workflow

1. Install dependencies with `npm install`.
2. Start development with `npm run dev`.
3. Make focused edits in `src`.
4. Run `npm run build` before committing.
5. If changing visible layout, verify the page in a browser at desktop and mobile widths.
6. Update `src/data/siteUpdates.ts` and `CHANGELOG.md` for user facing additions.

## Routing Pattern

Routes are handled near the top of `App()` in `src/App.tsx`.

Example:

```tsx
if (currentPath === '/travelvid' || currentPath === '/TravelVidRecorder') {
  return <TravelVid />;
}
```

When adding a page:

1. Create `src/NewPage.tsx`.
2. Import it in `src/App.tsx`.
3. Add a route condition before the homepage return.
4. Add navigation or promo links as needed.
5. Add a What's New entry in `src/data/siteUpdates.ts` if the page should appear in the public update feed.

Internal links usually prevent default browser navigation, call `window.history.pushState`, dispatch a `PopStateEvent`, and scroll to the top.

## Page Metadata

Standalone product pages use `useEffect` to set `document.title` and meta description. Many pages also add Open Graph and Twitter meta tags and remove them on unmount.

When adding metadata:

- Save the previous title.
- Save any previous description content.
- Restore previous values in the cleanup function.
- Remove any meta tags that were created by the page.

## Homepage Product Promos

Homepage promo sections live in `src/App.tsx`. Current promo order starts with TravelVid Recorder near the top, followed by GPhotos2Shorts, JimWas Recorder, Lingo Echo, and Swift PDF Editor.

Standalone interactive pages such as WoWPolitics should use route stable assets in `public`, set page metadata in `useEffect`, and add an entry to `src/data/siteUpdates.ts`.

Design conventions:

- Use full width sections, not nested cards.
- Keep product CTAs obvious.
- Use real product screenshots or specific UI mockups.
- Use Lucide icons for small feature bullets.
- Keep copy direct and human.

## Mission Logs

Mission logs are Markdown files in `src/content/logs`.

Each file should include frontmatter:

```md
---
title: "Example Mission"
tag: "OP-EXAMPLE"
status: "SUCCESS"
year: "2026"
date: "2026-08-20"
summary: "Short summary for the modal."
audio: "/audio/example.mp3"
---

Mission body goes here.
```

The files are imported manually at the top of `src/App.tsx` and registered in `MOCK_MODULES`. When adding a new log, add both the import and the map entry.

## What's New System

The public What's New page and homepage preview use `src/data/siteUpdates.ts`.

Each update has:

- `date`
- `title`
- `category`
- `summary`
- optional `href`
- `items`

The homepage shows the first three entries. Keep the newest entries at the top.

## Live Telemetry API

The API is stored in `api`.

Endpoints:

- `POST /api/location`: Accepts authenticated GPS payloads.
- `GET /api/location/latest`: Returns the latest stored location as JSON.
- `GET /api/location/log`: Returns stored location history as XML.

`POST /api/location` requires an `X-API-KEY` header matching `SITE_GPS_API_KEY`.

Payload shape:

```json
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "accuracy": 10,
  "speed": 0,
  "timestamp": "2026-08-20T12:00:00.000Z",
  "device_id": "iphone",
  "device_name": "Jim iPhone"
}
```

Storage:

- Production uses Vercel Blob when `BLOB_READ_WRITE_TOKEN` exists.
- Local development uses `.data/location-log.json`.
- History is capped at 500 records.

## Static Assets

Assets in `public` are served from the root URL. Example: `public/recorder/og.png` is available as `/recorder/og.png`.

Imported assets in `src/assets` are bundled by Vite and referenced through imports.

Use `public` for route stable assets and app screenshots. Use `src/assets` when the asset is part of a component bundle.

WoWPolitics screenshots live in `public/wow-politics` and are referenced by root relative paths such as `/wow-politics/inn-debate.jpg`.

## Styling

Tailwind CSS 4 is loaded through the Vite plugin. Most styling is inline class based.

Guidelines:

- Follow the existing dark, high contrast product style.
- Prefer section level layouts over card inside card structures.
- Use responsive grid tracks and stable dimensions for phone mockups, cards, buttons, and hero visuals.
- Do not let button text or badges overflow on mobile.
- Avoid decorative clutter that does not explain the product.

## Build And Validation

Required before shipping:

```bash
npm run build
```

Recommended for larger visual changes:

```bash
npm run dev -- --host 127.0.0.1
```

Then open:

- `http://127.0.0.1:5173/`
- Any new route being changed
- `/apps`
- `/whats-new`

Check for:

- No blank screens
- No broken images
- No console errors
- Mobile text fits
- Internal route links work

## Deployment

The site is deployed as a Vite app on Vercel.

`vercel.json` includes:

- API rewrite for `/api/(.*)`
- Single page app fallback for all other routes

The repo does not currently include an OpenAI Sites hosting config.

## Maintenance Checklist

When adding a new product page:

- Add the component under `src`.
- Add the route to `src/App.tsx`.
- Add homepage promo only if it deserves homepage space.
- Add or update the app card in `src/Apps.tsx`.
- Add a `siteUpdates.ts` entry.
- Add a `CHANGELOG.md` entry.
- Run `npm run build`.

When adding a new mission log:

- Add the Markdown file under `src/content/logs`.
- Add the import in `src/App.tsx`.
- Add it to `MOCK_MODULES`.
- Confirm it appears in the Mission Log section.
