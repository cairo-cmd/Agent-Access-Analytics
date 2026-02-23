/**
 * Agent Access Analytics - Backend
 * Simple Express server: POST /track, GET /events. No auth. Demo MVP only.
 */

const express = require("express");
const { insertEvent, getAllEvents } = require("./db/sqlite");

const app = express();
const PORT = process.env.PORT || 3001;

// Parse JSON body
app.use(express.json());

// CORS: allow frontend (demo only, no auth)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

/**
 * Detect if userAgent indicates a bot/agent (headless, crawler, etc.)
 * Regex: bot|crawler|headless|playwright|puppeteer
 */
function isAgentUserAgent(userAgent) {
  if (!userAgent || typeof userAgent !== "string") return false;
  const agentPattern = /bot|crawler|headless|playwright|puppeteer/i;
  return agentPattern.test(userAgent);
}

/**
 * POST /track
 * Receive tracking events from frontend. Detect agent from userAgent and store.
 */
app.post("/track", (req, res) => {
  try {
    const body = req.body;
    const userAgent = body.userAgent || (req.get("User-Agent") || "");
    const isAgent = isAgentUserAgent(userAgent);

    const event = {
      eventType: body.eventType || "pageview",
      url: body.url,
      path: body.path,
      referrer: body.referrer,
      userAgent,
      isAgent,
      element: body.element,
      timestamp: body.timestamp ? parseInt(body.timestamp, 10) : Date.now(),
    };

    insertEvent(event);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("POST /track error:", err);
    res.status(500).json({ error: "Failed to store event" });
  }
});

/**
 * GET /events
 * Return all stored events (no pagination for demo).
 */
app.get("/events", (req, res) => {
  try {
    const events = getAllEvents();
    // Convert isAgent integer to boolean for API response
    const normalized = events.map((e) => ({
      ...e,
      isAgent: Boolean(e.isAgent),
    }));
    res.json(normalized);
  } catch (err) {
    console.error("GET /events error:", err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

app.listen(PORT, () => {
  console.log(`Agent Access Analytics backend running at http://localhost:${PORT}`);
});
