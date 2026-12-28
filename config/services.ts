// /services: prices, ids and pending data in one place. Copy lives in messages/*.ts under `services`.
// Source: "ezerangel.com — /services: arquitectura, copy y medición v1" (Dec 3, 2026).

export const offerIds = ["diagnosis", "launch", "first_version", "support"] as const;
export type OfferId = (typeof offerIds)[number];
// "none": the visitor didn't come from an offer button.
export type OfferChoice = OfferId | "none";

export type Offer = {
  id: OfferId;
  anchor: string; // card id, linked from the process steps and from Writing
  position: number; // 1–4, as sent to GA4
  price: number; // USD. For "from" offers, the minimum
  from: boolean; // shows "From $X" and uses minPrice in JSON-LD
  unit?: "launch" | "month";
};

// Display order follows the buyer's stage: diagnose → build → launch → maintain.
export const offers: readonly Offer[] = [
  { id: "diagnosis", anchor: "offer-diagnosis", position: 1, price: 250, from: false },
  { id: "first_version", anchor: "offer-first-version", position: 2, price: 3000, from: true },
  { id: "launch", anchor: "offer-launch", position: 3, price: 350, from: false, unit: "launch" },
  { id: "support", anchor: "offer-support", position: 4, price: 300, from: true, unit: "month" },
];

export function isOfferChoice(value: unknown): value is OfferChoice {
  return value === "none" || (offerIds as readonly unknown[]).includes(value);
}

// Prices are written the same way in both languages: "$3,000 USD".
export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export const budgetRanges = ["lt_1k", "1k_3k", "3k_8k", "gt_8k", "unsure"] as const;
export type BudgetRange = (typeof budgetRanges)[number];

export const services = {
  // Launch clients: 3 spots at 10% off. Set `launchSpotsOpen: false` when they're taken.
  launchSpotsOpen: true,
  // Cal.com 20-minute call, one event per language. Empty = booking links are hidden.
  bookingUrl: {
    en: "https://cal.com/ezerangel/call",
    es: "https://cal.com/ezerangel/llamada",
  },
  // People using Fiscalio in the beta. Only a real number; null = the line isn't shown.
  fiscalioBetaUsers: null as number | null,
  // Real testimonials only: name, role and a link to the public recommendation.
  // An empty `href` hides the link (PENDING: the LinkedIn URL of Abraham E.'s recommendation).
  testimonials: [
    {
      id: "abraham-e",
      name: "Abraham E.",
      role: {
        en: "Director of Product Management, Top Doctors",
        es: "Director de Product Management, Top Doctors",
      },
      href: "",
      // Written in Spanish; the English page shows a translation and says so.
      original: "es" as const,
      // Short pull quote for the social proof band under the hero, split so one phrase can be
      // italicised. The full quote is kept below as the source.
      excerpt: {
        en: {
          before: "One of the best people I’ve brought onto my team. I ",
          emphasis: "highly recommend",
          after: " his work.",
        },
        es: {
          before: "Uno de los mejores elementos que pude integrar en mi equipo de trabajo. ",
          emphasis: "Recomiendo ampliamente",
          after: " su trabajo.",
        },
      },
      quote: {
        en: "Ezequiel is a dedicated, innovative professional with a real drive to learn. He took on a critical role in the company and moved it forward in very little time, through effort and dedication. One of the best people I’ve brought onto my team. I highly recommend his work.",
        es: "Ezequiel es un profesionista dedicado, innovador y con muchas ganas de aprender. Tomó un puesto crítico dentro de la empresa y logró llevarlo adelante en muy poco tiempo a base de esfuerzo y dedicación. Uno de los mejores elementos que pude integrar en mi equipo de trabajo. Recomiendo ampliamente su trabajo.",
      },
    },
  ],
} as const;
