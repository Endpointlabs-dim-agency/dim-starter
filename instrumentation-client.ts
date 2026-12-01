// EndpointLabs preview chrome guard (development only).
//
// The builder's live preview runs `next dev`. When a page fails to COMPILE
// ("Build Error": module not found, syntax error), Next serves a page that
// never renders app/layout.tsx — so <PreviewBridge /> and app/globals.css
// never load, and nothing hides Next's full-screen dev error overlay. An
// app owner saw that raw overlay mid-build (2026-12-01).
//
// Next runs this file on every page before hydration as part of its own
// client bootstrap, not as part of the page, so it still runs when the page
// itself failed to compile. It only HIDES the overlay (inline !important,
// never removing nodes — Next re-appends removed portals). The builder
// workspace detects the broken page on its own (a server-error answer) and
// shows its calm state; build errors reach the agent through the dev-server
// log, not through this overlay.
//
// Development only: production builds skip all of it. PLATFORM-MANAGED —
// do not remove.

if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  const hide = (el: Element) =>
    (el as HTMLElement).style.setProperty("display", "none", "important");
  const sweep = () => {
    document
      .querySelectorAll("nextjs-portal, [data-nextjs-dev-overlay]")
      .forEach(hide);
  };
  const start = () => {
    sweep();
    new MutationObserver(sweep).observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
}
