# agent-access-analytics-backend

Backend for **Agent Access Analytics** MVP: receives tracking events from the frontend, detects human vs AI/agent (bot, headless browsers) from `userAgent`, and stores them in SQLite.

## What it does

- **POST /track** – Accepts events (`pageview`, `click`) with `url`, `path`, `referrer`, `userAgent`, optional `element`, `timestamp`. Sets `isAgent = true` when `userAgent` matches: `bot|crawler|headless|playwright|puppeteer`.
- **GET /events** – Returns all stored events (no pagination).

Database: SQLite file `analytics.db` in the project root (created on first run).

## Install

```bash
cd agent-access-analytics-backend
npm install
```

## Run

```bash
npm start
```

Server runs at `http://localhost:3001` (or `PORT` env var).

## Test human vs agent traffic

- **Human**: Use the frontend in a normal browser; events will have `isAgent: false` (unless you spoof a bot user-agent).
- **Agent**: Send a request with a bot-like `User-Agent`, e.g.:

```bash
curl -X POST http://localhost:3001/track \
  -H "Content-Type: application/json" \
  -d '{"eventType":"pageview","url":"http://example.com","path":"/","referrer":"","userAgent":"HeadlessChrome/1.0","timestamp":'$(date +%s000)'}'
```

Then `GET http://localhost:3001/events` and check that the event has `isAgent: true`.

## Tech

- Node.js, Express, plain JavaScript
- SQLite via `better-sqlite3`
- No authentication, no pagination – demo MVP only.
