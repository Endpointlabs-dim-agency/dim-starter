"use client";

import { useEffect } from "react";

// EndpointLabs preview bridge — lets the builder workspace enter a
// "click an element to edit it" mode inside the dev-preview iframe.
// Runs ONLY in development (next dev inside a builder session) and only when
// embedded in a trusted parent. Compiled out of production builds; the live
// site never carries any of this. DO NOT REMOVE from app/layout.tsx.

// The builder is served from the apex AND the app subdomain (signed-in
// users land on https://endpointlabs.io/builder). Missing the apex here
// silently disabled click-to-target, visual text edit, and crash reports
// for everyone building there (found 2026-12-01).
const ALLOWED_PARENTS = [
  "https://app.endpointlabs.io",
  "https://endpointlabs.io",
  "https://www.endpointlabs.io",
  "http://localhost:3000",
];

interface SelectedElement {
  tag: string;
  id?: string;
  classes: string[];
  text?: string;
  selector: string;
  component?: string;
}

function cssPath(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node.tagName !== "BODY" && node.tagName !== "HTML" && parts.length < 6) {
    let part = node.tagName.toLowerCase();
    if (node.id) {
      parts.unshift(`#${node.id}`);
      break;
    }
    const parent: Element | null = node.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(
        (c) => c.tagName === node!.tagName,
      );
      if (siblings.length > 1)
        part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
    }
    parts.unshift(part);
    node = parent;
  }
  return parts.join(" > ");
}

// Framework wrappers that sit between user components in the fiber tree —
// never useful as "which component is this" answers.
const INTERNAL_COMPONENTS =
  /^(RootLayout|SegmentViewNode|(Outer|Inner)?LayoutRouter|Router|Root|HotReload|ErrorBoundary(Handler)?|RedirectBoundary|RedirectErrorBoundary|LoadingBoundary|NotFoundBoundary|ScrollAndFocusHandler|RenderFromTemplateContext|MetadataBoundary|OutletBoundary|ViewportBoundary|PreviewBridge|Toaster)$/;

function componentName(el: Element): string | undefined {
  try {
    const key = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
    if (!key) return undefined;
    let fiber = (el as unknown as Record<string, { return?: unknown; type?: unknown }>)[
      key
    ] as { return?: unknown; type?: unknown } | undefined;
    let depth = 0;
    while (fiber && depth < 25) {
      const t = fiber.type;
      const name =
        typeof t === "function"
          ? (t as { displayName?: string; name?: string }).displayName ||
            (t as { name?: string }).name
          : undefined;
      if (name && /^[A-Z]/.test(name)) {
        if (INTERNAL_COMPONENTS.test(name)) return undefined;
        return name;
      }
      fiber = fiber.return as typeof fiber;
      depth += 1;
    }
  } catch {
    // best-effort only
  }
  return undefined;
}

function describe(el: Element): SelectedElement {
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  return {
    tag: el.tagName.toLowerCase(),
    id: el.id || undefined,
    classes: Array.from(el.classList).slice(0, 6),
    text: text ? text.slice(0, 140) : undefined,
    selector: cssPath(el),
    component: componentName(el),
  };
}

export function PreviewBridge() {
  // Dev-chrome suppression + app-error reporting (2026-08-14, from
  // Michelle's feedback — she screenshotted raw Next error overlays twice
  // in two days). Next's dev error overlay, "N Issues" pill, and devtools
  // are developer chrome the app owner must never see; build problems
  // surface through the builder's own feed. The globals.css nextjs-portal
  // rule alone cannot win on Next 15.5: the overlay wrapper carries inline
  // styles and Next re-appends the portal via its own MutationObserver if
  // removed — so hide with inline !important styles (which beat
  // everything) and never REMOVE the nodes. DO NOT REMOVE this block.
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const hide = (el: Element) =>
      (el as HTMLElement).style.setProperty("display", "none", "important");
    const sweep = () => {
      document
        .querySelectorAll("nextjs-portal, [data-nextjs-dev-overlay]")
        .forEach(hide);
    };
    sweep();
    const mo = new MutationObserver(sweep);
    mo.observe(document.body, { childList: true });

    // Error-state reporting to the builder workspace: while a build is
    // rewiring files the dev server briefly serves broken intermediate
    // states — the host masks the preview with calm copy on
    // epl-app-error and lifts it on epl-app-ok. Posting to a non-matching
    // targetOrigin is silently dropped, so reporting to every allowed
    // parent is safe.
    if (window.parent === window) return () => mo.disconnect();
    let lastErrorAt = 0;
    let lastDetailAt = 0;
    const report = (
      type: string,
      detail?: { message: string; source?: string },
    ) => {
      for (const origin of ALLOWED_PARENTS)
        window.parent.postMessage(detail ? { type, detail } : { type }, origin);
    };
    // Crash reports now CARRY the error text (epl-app-error detail): the
    // workspace forwards it into the builder's runtime error capture so the
    // AI sees what actually broke in the browser. The mask signal itself is
    // unchanged; detail is throttled so a crash loop can't flood anyone.
    const reportCrash = (message?: string, source?: string) => {
      lastErrorAt = Date.now();
      const msg = (message ?? "").trim();
      if (msg && Date.now() - lastDetailAt > 2000) {
        lastDetailAt = Date.now();
        report("epl-app-error", {
          message: msg.slice(0, 500),
          ...(source ? { source: source.slice(0, 200) } : {}),
        });
      } else {
        report("epl-app-error");
      }
    };
    const onError = (e: Event) => {
      if (e instanceof ErrorEvent) {
        const src = e.filename
          ? `${e.filename.split("/").pop()}:${e.lineno}`
          : undefined;
        reportCrash(e.message || "Script error", src);
      } else {
        const reason = (e as PromiseRejectionEvent).reason;
        reportCrash(
          `Unhandled rejection: ${reason instanceof Error ? reason.message : String(reason)}`,
        );
      }
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onError);
    // Tell the workspace this document is going away, so it covers the
    // preview BEFORE the next document paints. If the next answer is not the
    // app (e.g. a hosting edge page while the dev server restarts), the
    // workspace keeps it covered until the app proves itself again.
    const onPageHide = () => report("epl-nav-start");
    window.addEventListener("pagehide", onPageHide);
    // Serious console errors (hydration mismatches, render crashes) surface
    // through console.error, not window.onerror. They ride a SEPARATE
    // message type that feeds error capture only — never the preview mask,
    // because a console error doesn't imply the page is unrenderable.
    const SERIOUS_CONSOLE =
      /hydration|did not match|Maximum update depth|Cannot read|is not a function|is not defined|Minified React error|Objects are not valid as a React child|Functions cannot be passed/i;
    const origConsoleError = console.error;
    console.error = (...args: unknown[]) => {
      origConsoleError.apply(console, args as []);
      try {
        const text = args
          .map((a) =>
            a instanceof Error ? a.message : typeof a === "string" ? a : "",
          )
          .join(" ")
          .trim();
        if (
          text &&
          SERIOUS_CONSOLE.test(text) &&
          Date.now() - lastDetailAt > 2000
        ) {
          lastDetailAt = Date.now();
          report("epl-app-console-error", {
            message: text.slice(0, 500),
            source: "console",
          });
        }
      } catch {
        // reporting must never break the page
      }
    };
    const heartbeat = setInterval(() => {
      // Error screens set __eplAppError while mounted — window error
      // events go quiet after the initial throw, but the app is still
      // broken; never report ok while one is up.
      const errorScreenUp = Boolean(
        (window as unknown as Record<string, unknown>).__eplAppError,
      );
      if (!errorScreenUp && Date.now() - lastErrorAt > 6000)
        report("epl-app-ok");
    }, 2500);
    return () => {
      mo.disconnect();
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onError);
      window.removeEventListener("pagehide", onPageHide);
      console.error = origConsoleError;
      clearInterval(heartbeat);
    };
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    if (window.parent === window) return;

    let active = false;
    let parentOrigin: string | null = null;
    let box: HTMLDivElement | null = null;
    let label: HTMLDivElement | null = null;
    let current: Element | null = null;

    const post = (data: Record<string, unknown>) => {
      if (parentOrigin) window.parent.postMessage(data, parentOrigin);
    };

    const ensureOverlay = () => {
      if (box) return;
      box = document.createElement("div");
      box.style.cssText =
        "position:fixed;z-index:2147483646;pointer-events:none;border:2px solid #14b8a6;background:rgba(20,184,166,0.08);border-radius:3px;transition:all 60ms ease;display:none";
      label = document.createElement("div");
      label.style.cssText =
        "position:fixed;z-index:2147483647;pointer-events:none;background:#0f766e;color:#fff;font:11px/1.6 ui-monospace,monospace;padding:1px 6px;border-radius:3px;display:none;max-width:60vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
      document.body.appendChild(box);
      document.body.appendChild(label);
    };

    const hideOverlay = () => {
      if (box) box.style.display = "none";
      if (label) label.style.display = "none";
      current = null;
    };

    const highlight = (el: Element) => {
      ensureOverlay();
      const r = el.getBoundingClientRect();
      if (!box || !label) return;
      box.style.display = "block";
      box.style.left = `${r.left}px`;
      box.style.top = `${r.top}px`;
      box.style.width = `${r.width}px`;
      box.style.height = `${r.height}px`;
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
      label.textContent = `<${el.tagName.toLowerCase()}>${text ? ` ${text.slice(0, 60)}` : ""}`;
      label.style.display = "block";
      label.style.left = `${Math.max(4, r.left)}px`;
      label.style.top = `${r.top > 24 ? r.top - 22 : r.bottom + 4}px`;
    };

    const targetAt = (x: number, y: number): Element | null => {
      const el = document.elementFromPoint(x, y);
      if (!el || el === box || el === label || el === document.body) return null;
      return el;
    };

    const onMove = (e: MouseEvent) => {
      if (!active) return;
      const el = targetAt(e.clientX, e.clientY);
      if (!el) {
        hideOverlay();
        return;
      }
      current = el;
      highlight(el);
    };

    const swallow = (e: Event) => {
      if (!active) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };

    const onClick = (e: MouseEvent) => {
      if (!active) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const el = targetAt(e.clientX, e.clientY) ?? current;
      if (!el) return;
      post({ type: "epl-target-selected", element: describe(el) });
      setMode(false);
    };

    const onKey = (e: KeyboardEvent) => {
      if (!active || e.key !== "Escape") return;
      post({ type: "epl-target-cancelled" });
      setMode(false);
    };

    const setMode = (on: boolean) => {
      if (on === active) return;
      active = on;
      document.documentElement.style.cursor = on ? "crosshair" : "";
      if (!on) hideOverlay();
    };

    const onMessage = (e: MessageEvent) => {
      if (!ALLOWED_PARENTS.includes(e.origin)) return;
      const data = e.data as { type?: string; on?: boolean } | null;
      if (!data || typeof data.type !== "string") return;
      parentOrigin = e.origin;
      if (data.type === "epl-bridge-ping") post({ type: "epl-bridge-ready" });
      else if (data.type === "epl-target-mode") setMode(Boolean(data.on));
    };

    window.addEventListener("message", onMessage);
    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("mousedown", swallow, true);
    document.addEventListener("mouseup", swallow, true);
    document.addEventListener("pointerdown", swallow, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("mousedown", swallow, true);
      document.removeEventListener("mouseup", swallow, true);
      document.removeEventListener("pointerdown", swallow, true);
      document.removeEventListener("keydown", onKey, true);
      setMode(false);
      box?.remove();
      label?.remove();
    };
  }, []);

  return null;
}
