# Agent Access Analytics (MVP)

A proof-of-concept analytics system that helps tell whether website traffic comes from real people or from automated programs (AI agents, bots, or headless browsers).

This document describes the project as a whole. The system is split into two codebases: a backend and a frontend. Both live in this workspace.

---

## 1. Project Overview

**The problem**

When you look at website traffic, it is useful to know who is really visiting: a human using a browser, or an automated program (an "agent") such as a bot or a headless browser. Many analytics tools do not separate these two.

**What this MVP does**

Agent Access Analytics is a small, working demo that:

- Records each visit and each button click on a sample site.
- Labels each event as either **human** or **agent** using a simple rule (based on the "user agent" string that browsers and bots send).
- Shows the results in a simple dashboard: total events, human vs agent counts, and a list of events.

No login, no complex setup. It is built to show the idea clearly, not for production use.

---

## 2. High-Level Architecture

The system has four main parts that work together:

| Part | Role |
|------|------|
| **Demo Site** | A sample web page (title, short text, a few buttons). It represents any site you want to track. When someone opens it or clicks a button, that action is recorded. |
| **tracker.js** | A small script that runs in the browser. It automatically sends a "page view" when the page loads and sends a "click" event when a button is pressed. It sends these events to the backend. |
| **Backend API** | A server that receives events from the tracker, decides whether each event is from a human or an agent (using the visitor’s user-agent string), and saves everything in a local database. |
| **Dashboard** | A simple web screen that asks the backend for all stored events and shows: total number of events, how many are human vs agent, and a table of events (time, path, type, human/agent). |

**Flow in short:** Visitor opens Demo Site → tracker.js sends events → Backend stores them and marks human/agent → Dashboard reads from Backend and displays the numbers and list.

---

## 3. Features (MVP Scope)

What is actually implemented in this MVP:

- **Event tracking:** Page views and button clicks on the Demo Site are sent to the backend.
- **Human vs agent detection:** Each event is labeled as human or agent based on the user-agent string (e.g. strings containing "bot", "crawler", "headless", "playwright", "puppeteer" are treated as agent).
- **Event storage:** All events are stored in a file-based SQLite database on the backend.
- **Analytics dashboard:** A single dashboard that shows total events, human count, agent count, and a table of events (timestamp, path, event type, human/agent).

Nothing else is in scope for this demo (no login, no real-time updates, no advanced analytics).

---

## 4. Tech Stack

- **Backend:** Node.js, Express (HTTP server), SQLite (database). Plain JavaScript.
- **Frontend:** React (Demo Site and Dashboard). Plain JavaScript.
- **Tracking:** Plain JavaScript in the browser (tracker.js). No third-party analytics SDK.

The backend and frontend are in two separate folders (repositories) in this workspace: `agent-access-analytics-backend` and `agent-access-analytics-frontend`.

---

## 5. How It Works (Step-by-Step)

1. A user (or an automated browser) opens the Demo Site in a browser.
2. The page loads and runs **tracker.js**. The tracker immediately sends one "pageview" event to the backend (with the current URL, path, referrer, and user-agent).
3. When the user clicks a button, the tracker sends a "click" event (with the same context plus which button was clicked).
4. The **backend** receives each event, checks the user-agent against a simple rule (e.g. contains "headless" or "puppeteer"), sets **human** or **agent**, and saves the event in SQLite.
5. When someone opens the **Dashboard**, the frontend asks the backend for all events. The backend returns the list; the dashboard shows totals (human vs agent) and the event table.

If the backend is not running, the tracker still runs but events are not stored, and the dashboard cannot show data.

---

## 6. Local Development Setup

**Prerequisites**

- Node.js installed on your machine (version 18 or newer is sufficient).
- Two terminal windows (one for backend, one for frontend).

**Run the backend**

1. Open a terminal.
2. Go to the backend folder: `cd agent-access-analytics-backend`
3. Install dependencies: `npm install`
4. Start the server: `npm start`

The backend will run at **http://localhost:3001**. Leave this terminal open.

**Run the frontend**

1. Open a second terminal.
2. Go to the frontend folder: `cd agent-access-analytics-frontend`
3. Install dependencies: `npm install`
4. Start the dev server: `npm run dev`

The frontend will run at **http://localhost:5173**. Open this address in your browser. The frontend is configured to send tracking requests to the backend on port 3001.

**Order:** Start the backend first, then the frontend. If the backend is not running, the Dashboard will show an error when loading events.

---

## 7. How to Test Agent vs Human Traffic

**Testing as a human**

1. With backend and frontend running, open **http://localhost:5173** in a normal browser (Chrome, Firefox, Safari, etc.).
2. Go to the **Demo Site** page. A pageview event is sent.
3. Click one or more buttons. Click events are sent.
4. Go to the **Dashboard**. You should see the events listed with **Agent: No** (human), because a normal browser does not send a user-agent that matches the agent rule.

**Testing as an agent (simulated)**

To see events marked as **Agent: Yes**, the backend must receive a request with a user-agent that looks like a bot or headless browser. Two options:

- **Option A – Manual request:** Use a tool like `curl` to send a POST request to the backend’s `/track` endpoint with a body that includes a user-agent string containing one of: "bot", "crawler", "headless", "playwright", "puppeteer". After that, refresh the Dashboard; the new event should appear with Agent: Yes.
- **Option B – Headless browser:** Use a real headless browser (e.g. Playwright or Puppeteer) to open the Demo Site. Those tools typically send a user-agent that the backend will classify as agent, so events from that visit will show as Agent: Yes in the Dashboard.

In both cases, the Dashboard table shows each event’s timestamp, path, event type (pageview or click), and whether it was human or agent.

---

## 8. Limitations (MVP)

This is a demo, not a production system. Current limitations:

- **Simple agent detection:** Only the user-agent string is used. Sophisticated bots can change this string, so some agents may be misclassified as human. The rule is intentionally minimal for the MVP.
- **No authentication:** The backend and dashboard do not require login. Anyone who can reach the URLs can send events and view the dashboard. Suitable only for local or trusted demos.
- **No production optimizations:** No rate limiting, no pagination on the events list, no retention policy, and no scaling considerations. The SQLite database is a single file on disk.

---

## 9. Future Improvements

Possible directions if the concept is taken beyond the MVP (not committed; for discussion):

- **Smarter agent detection:** Use additional signals (e.g. behavior, headers, or fingerprinting) to improve human vs agent classification.
- **Realtime dashboard:** Update the dashboard automatically when new events arrive, instead of requiring a manual refresh.
- **More event types:** Track additional actions (e.g. form submissions, scroll depth, or custom events) and filter by type in the dashboard.

---

## Repository Layout

| Folder | Purpose |
|--------|--------|
| [agent-access-analytics-backend](./agent-access-analytics-backend) | Backend API (Express + SQLite). Implements `POST /track` and `GET /events`. |
| [agent-access-analytics-frontend](./agent-access-analytics-frontend) | Frontend app (React). Contains the Demo Site, tracker.js, and the Dashboard. |

Each folder has its own `README.md` with install and run instructions specific to that part of the system.
