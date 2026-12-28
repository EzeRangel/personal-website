"use client";

import { useEffect } from "react";
import { isOfferChoice } from "@/config/services";
import { clearPendingEvents, track, trackWhenEnabled } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

// Page-level events of /services: services_view, offer_view (a card 50% visible, once) and
// faq_open. Clicks are tracked with data-track attributes (components/layout/Analytics.tsx).
export function ServicesTracking({ locale }: { locale: Locale }) {
  useEffect(() => {
    const offer = new URLSearchParams(window.location.search).get("offer");
    trackWhenEnabled("services_view", { locale, ...(isOfferChoice(offer) && offer !== "none" && { offer }) });

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const card = entry.target as HTMLElement;
          const id = card.dataset.offerId;
          if (!entry.isIntersecting || !id || seen.has(id)) continue;
          seen.add(id);
          observer.unobserve(card);
          track("offer_view", { offer_id: id, offer_position: Number(card.dataset.offerPosition) });
        }
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll<HTMLElement>("[data-offer-id]").forEach((card) => observer.observe(card));

    // Counted on the summary's click (keyboard activation clicks too), before the browser opens it:
    // `toggle` also fires for the question that starts open.
    const onClick = (event: MouseEvent) => {
      const summary = (event.target as Element | null)?.closest("summary");
      const details = summary?.parentElement;
      if (details instanceof HTMLDetailsElement && !details.open && details.dataset.faqId) {
        track("faq_open", { faq_id: details.dataset.faqId });
      }
    };
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick, { capture: true });
      clearPendingEvents();
    };
  }, [locale]);

  return null;
}

export function BookedTracking({ locale }: { locale: Locale }) {
  useEffect(() => {
    trackWhenEnabled("booking_complete", { locale });
    return () => clearPendingEvents();
  }, [locale]);
  return null;
}
