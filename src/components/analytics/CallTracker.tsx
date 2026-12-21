"use client";

import { useEffect } from "react";
import { pageview } from "@vercel/analytics";

/*
 * Counts taps/clicks on any phone link (href="tel:...") anywhere on the site.
 * Vercel Hobby has no custom events, so each call click is recorded as a
 * virtual page view: /call-click/<page the visitor was on>.
 * Read it in Vercel Analytics > Pages, filter "call-click".
 */
export default function CallTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (!link) return;
      try {
        const from = window.location.pathname === "/" ? "/home" : window.location.pathname;
        pageview({ route: "/call-click", path: `/call-click${from}` });
      } catch {}
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
