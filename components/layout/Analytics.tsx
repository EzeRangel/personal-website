"use client";

import { useEffect } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { useConsent } from "@/lib/consent";
import { setAnalyticsEnabled, track, type AnalyticsEvent } from "@/lib/analytics";

// Elements opt in with data-track="<event>" and data-track-<param>="<value>". Multi-word params
// go out in snake_case (data-track-cta-id → cta_id); whole numbers go out as numbers.
function onClick(event: MouseEvent) {
  const element = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
  if (!element) return;
  const params: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(element.dataset)) {
    if (key.startsWith("track") && key !== "track" && value !== undefined) {
      const name = key.slice(5).replace(/^[A-Z]/, (c) => c.toLowerCase()).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
      params[name] = /^\d+$/.test(value) ? Number(value) : value;
    }
  }
  track(element.dataset.track as AnalyticsEvent, params);
}

export function Analytics({ gaId }: { gaId: string }) {
  const consent = useConsent();
  const enabled = consent === "granted" && gaId !== "";

  useEffect(() => {
    setAnalyticsEnabled(enabled);
    if (!enabled) return;
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [enabled]);

  return enabled ? <GoogleAnalytics gaId={gaId} /> : null;
}
