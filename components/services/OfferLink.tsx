"use client";

import type { OfferId } from "@/config/services";

export const offerEvent = "services:offer";

// An offer card's button. It links to /services?offer=<id>#contact, so it works without JavaScript
// and from other pages. On /services it skips the reload: it puts ?offer= in the URL, tells the
// form which offer was chosen and takes the visitor to #contact.
export function OfferLink({
  offer,
  position,
  priceFrom,
  href,
  className,
  children,
}: {
  offer: OfferId;
  position: number;
  priceFrom: number;
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      data-track="offer_click"
      data-track-offer-id={offer}
      data-track-offer-position={position}
      data-track-price-from={priceFrom}
      data-track-currency="USD"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const target = document.getElementById("contact");
        if (!target) return;
        event.preventDefault();
        const url = new URL(window.location.href);
        url.searchParams.set("offer", offer);
        url.hash = "contact";
        window.history.replaceState(window.history.state, "", url);
        window.dispatchEvent(new CustomEvent<OfferId>(offerEvent, { detail: offer }));
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        target.focus({ preventScroll: true });
      }}
    >
      {children}
    </a>
  );
}
