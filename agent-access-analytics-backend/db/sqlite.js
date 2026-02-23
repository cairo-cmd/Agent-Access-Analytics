/**
 * SQLite database setup and helpers.
 * File-based DB for demo MVP - no migrations, simple schema.
 */

const Database = require("better-sqlite3");
const path = require("path");

// DB file in project root
const dbPath = path.join(__dirname, "..", "analytics.db");
const db = new Database(dbPath);

// Create events table if not exists
db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    eventType TEXT NOT NULL,
    url TEXT,
    path TEXT,
    referrer TEXT,
    userAgent TEXT,
    isAgent INTEGER NOT NULL,
    element TEXT,
    timestamp INTEGER NOT NULL
  )
`);

/**
 * Insert a single event.
 * @param {Object} event - { eventType, url, path, referrer, userAgent, isAgent, element, timestamp }
 */
function insertEvent(event) {
  const stmt = db.prepare(`
    INSERT INTO events (eventType, url, path, referrer, userAgent, isAgent, element, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    event.eventType,
    event.url ?? "",
    event.path ?? "",
    event.referrer ?? "",
    event.userAgent ?? "",
    event.isAgent ? 1 : 0,
    event.element ?? "",
    event.timestamp ?? Date.now()
  );
}

/**
 * Get all events (no pagination for demo).
 */
function getAllEvents() {
  const stmt = db.prepare(
    "SELECT id, eventType, url, path, referrer, userAgent, isAgent, element, timestamp FROM events ORDER BY timestamp DESC"
  );
  return stmt.all();
}

module.exports = { db, insertEvent, getAllEvents };
