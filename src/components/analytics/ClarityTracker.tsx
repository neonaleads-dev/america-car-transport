"use client";

import { useEffect } from "react";

// Microsoft Clarity (heatmaps + session recordings), project "America Car Transport".
// Loads after the page is idle so it never competes with the first paint, and only
// on the live domain so local and preview visits are not recorded. Visitors who send
// the Global Privacy Control signal are skipped. The quote form is masked with
// data-clarity-mask in QuoteCalculator.
const CLARITY_ID = "zy6w1qrkss";
const LIVE_HOST = /(^|\.)americacartransport\.com$/;

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };
type ClarityWindow = Window & { clarity?: ClarityFn };

function loadClarity() {
  const w = window as ClarityWindow;
  if (w.clarity) return;
  const queue: ClarityFn = (...args) => {
    (queue.q = queue.q || []).push(args);
  };
  w.clarity = queue;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(script);
}

export default function ClarityTracker() {
  useEffect(() => {
    if (!LIVE_HOST.test(window.location.hostname)) return;
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;

    const start = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(loadClarity, { timeout: 3000 });
      else setTimeout(loadClarity, 1500);
    };
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return null;
}
