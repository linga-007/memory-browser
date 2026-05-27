# Memory Browser

Memory Browser is a Chrome extension and React dashboard for saving, searching, and revisiting browsing history.

The extension tracks visited pages, sends page data to a local FastAPI backend, and stores the content in a vector database. The React UI provides two main experiences:

- a browser popup for quick search
- a dashboard for browsing saved memory entries and recent activity

## Features

- Automatically captures page title, URL, and page text when a tab finishes loading
- Saves pages to a local backend at `http://127.0.0.1:8000`
- Searches saved pages by semantic query
- Shows a dashboard of stored memories and recent visited URLs
- Uses a compact search view that displays matching URLs only

## Project Structure

- `public/` - Chrome extension assets, including `manifest.json` and `background.js`
- `src/pages/` - Main dashboard page
- `src/components/` - Reusable dashboard UI components
- `src/popup/` - Extension popup UI
- `src/main.jsx` - React app entry point
- `vite.config.js` - Vite configuration

## Backend Contract

This frontend expects a local FastAPI backend with these endpoints:

- `POST /save`
  - body: `{ title, url, content }`
  - saves a page into storage
- `POST /search`
  - body: `{ query }`
  - returns search matches
- `GET /history`
  - returns stored history for the dashboard

The backend code you shared uses `generate_embedding` and a `collection` object, so both services must run together for the extension and dashboard to work correctly.

## Requirements

- Node.js 18 or later
- npm
- Google Chrome or Microsoft Edge
- A running local FastAPI backend on `http://127.0.0.1:8000`

## Install

```bash
npm install
```

## Run the Frontend

```bash
npm run dev
```

This starts the Vite development server.

## Build for Production

```bash
npm run build
```

## Preview the Production Build

```bash
npm run preview
```

## Load as a Chrome Extension

1. Run `npm run build`.
2. Open Chrome and go to `chrome://extensions`.
3. Enable Developer mode.
4. Click Load unpacked.
5. Select the generated `dist` folder.

## How It Works

1. `public/background.js` listens for tab updates.
2. When a page finishes loading, it extracts the title, URL, and visible text.
3. The page data is sent to the backend `POST /save` endpoint.
4. The popup search UI calls `POST /search`.
5. The dashboard loads saved entries from `GET /history`.

## Notes

- The extension ignores browser internal pages such as `chrome://` and `edge://`.
- Search results intentionally show matching URLs only.
- Timeline entries show the most recent visited URLs first.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run preview` - preview the build locally
- `npm run lint` - run ESLint

## License

No license file is included yet.