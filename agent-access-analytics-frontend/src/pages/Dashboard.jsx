import { useState, useEffect } from "react";

const EVENTS_API = "/events";

/**
 * Dashboard: fetch GET /events, show total events, agent vs human, and events table.
 */
export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(EVENTS_API)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setEvents(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load events");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const agentCount = events.filter((e) => e.isAgent).length;
  const humanCount = events.length - agentCount;

  if (loading) return <p>Loading events…</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      <h1>Analytics Dashboard</h1>
      <div style={{ marginBottom: 24 }}>
        <p><strong>Total events:</strong> {events.length}</p>
        <p><strong>Human:</strong> {humanCount}</p>
        <p><strong>Agent (bot/headless):</strong> {agentCount}</p>
      </div>
      <h2>Events</h2>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #333", textAlign: "left" }}>
            <th style={{ padding: 8 }}>timestamp</th>
            <th style={{ padding: 8 }}>path</th>
            <th style={{ padding: 8 }}>eventType</th>
            <th style={{ padding: 8 }}>isAgent</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: 8 }}>{new Date(e.timestamp).toISOString()}</td>
              <td style={{ padding: 8 }}>{e.path ?? "-"}</td>
              <td style={{ padding: 8 }}>{e.eventType}</td>
              <td style={{ padding: 8 }}>{e.isAgent ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {events.length === 0 && <p style={{ color: "#666" }}>No events yet. Visit the Demo Site and click buttons to generate traffic.</p>}
    </div>
  );
}
