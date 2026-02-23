/**
 * Agent Access Analytics - Frontend tracker
 * Auto pageview on load, click events on buttons. POST to backend /track. Fail silently.
 */

const TRACK_ENDPOINT = "/track";

function getPayload(eventType, extra = {}) {
  return {
    eventType,
    url: typeof window !== "undefined" ? window.location.href : "",
    path: typeof window !== "undefined" ? window.location.pathname : "",
    referrer: typeof document !== "undefined" ? document.referrer || "" : "",
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    timestamp: Date.now(),
    ...extra,
  };
}

function send(data) {
  try {
    fetch(TRACK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => {});
  } catch (e) {
    console.error("Error sending tracking event:", e);
  }
}

// Pageview on load
if (typeof window !== "undefined") {
  send(getPayload("pageview"));
}

// Click tracking: delegate on document
if (typeof document !== "undefined") {
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!target || target.tagName !== "BUTTON") return;
    send(
      getPayload("click", {
        element:
          target.textContent ||
          target.getAttribute("data-track-id") ||
          "button",
      }),
    );
  });
}

// Optional: expose for manual track (e.g. DemoSite can call window.trackClick)
if (typeof window !== "undefined") {
  window.trackClick = function (elementName) {
    send(getPayload("click", { element: elementName }));
  };
}
