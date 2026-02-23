# agent-access-analytics-frontend

Frontend for **Agent Access Analytics** MVP: a demo site that sends tracking events and a dashboard that shows human vs agent (bot/headless) analytics.

## What it does

- **Demo Site** – Fake site with title, description, and 2–3 buttons. Loads `tracker.js`: sends a pageview on load and click events for buttons. Data is sent to the backend `/track`.
- **Dashboard** – Fetches `GET /events` from the backend and displays total events, agent vs human counts, and a table of events (timestamp, path, eventType, isAgent).
- **Tracker** – Runs on page load, sends pageview; click events are sent for button clicks. POSTs to `/track`, fails silently on error.

## Install

```bash
cd agent-access-analytics-frontend
npm install
```

## Run

1. Start the backend first (in `agent-access-analytics-backend`): `npm start` (default `http://localhost:3001`).
2. Start the frontend:

```bash
npm run dev
```

App runs at `http://localhost:5173`. Vite proxies `/track` and `/events` to the backend.

## How to test human vs agent traffic

- **Human**: Open the app in a normal browser, go to Demo Site, click buttons. In Dashboard you should see events with `isAgent: No`.
- **Agent**: Simulate a bot by sending a POST to the backend with a bot-like `userAgent` (e.g. `HeadlessChrome` or `Puppeteer`). Then refresh the Dashboard – the new event will show `isAgent: Yes`. You can also use browser dev tools to override `navigator.userAgent` (if your browser supports it) or use a headless browser (Playwright/Puppeteer) to visit the Demo Site; those requests will be marked as agent.

## Tech

- React, React Router, plain JavaScript
- Vite for dev/build
- No UI framework – minimal inline styles for demo clarity. MVP only.
