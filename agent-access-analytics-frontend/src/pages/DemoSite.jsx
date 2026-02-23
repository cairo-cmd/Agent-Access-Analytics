import { useEffect } from "react";
import "../tracker/tracker.js";

/**
 * Fake demo site: title, description, buttons. Tracker loads and sends pageview + clicks.
 */
export default function DemoSite() {
  useEffect(() => {
    // Tracker runs on load via script; pageview already sent when this page mounts
  }, []);

  return (
    <div>
      <h1>Demo Site</h1>
      <p>
        This is a fake site for the Agent Access Analytics MVP. Navigate and click
        buttons to generate traffic. Human visits and agent (bot/headless) visits
        are distinguished in the dashboard.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
        <button type="button">Learn more</button>
        <button type="button">Contact</button>
        <button type="button">Sign up</button>
      </div>
      <p style={{ marginTop: 24, color: "#666", fontSize: 14 }}>
        Open the Dashboard to see total events, agent vs human counts, and the
        events table.
      </p>
    </div>
  );
}
