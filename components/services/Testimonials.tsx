"use client";

import { useState } from "react";
import { format, type Locale, type Messages } from "@/lib/i18n";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  href: string;
  translated: boolean;
  lang: Locale;
};

const pad = (n: number) => String(n).padStart(2, "0");

// Full-width carousel, one testimonial at a time. With a single one the arrows stay disabled.
export function Testimonials({ items, copy }: { items: Testimonial[]; copy: Messages["services"]["proof"]["testimonials"] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  const total = items.length;

  return (
    <section className="sv-testi" aria-roledescription="carousel" aria-label={copy.label}>
      <span className="sv-testi__mark" aria-hidden="true" />
      <figure
        className="sv-testi__quote"
        role="group"
        aria-roledescription="slide"
        aria-label={format(copy.slide, { current: index + 1, total })}
        style={{ margin: 0 }}
      >
        <blockquote lang={item.lang} style={{ margin: 0 }}>
          “{item.quote}”
        </blockquote>
      </figure>
      <div className="sv-testi__foot">
        <div className="sv-testi__who">
          <span className="sv-quote__who">{item.name}</span>
          <span className="er-small">{item.role}</span>
          {(item.translated || item.href) && (
            <span className="sv-quote__meta">
              {item.translated && <span className="er-meta">{copy.translated}</span>}
              {item.href && (
                <a className="er-link" href={item.href} target="_blank" rel="noopener">
                  {copy.linkedin}
                </a>
              )}
            </span>
          )}
        </div>
        <div className="sv-testi__nav">
          <span className="er-meta er-tabular sv-testi__count" aria-live="polite">
            {pad(index + 1)} / {pad(total)}
          </span>
          <button
            className="sv-testi__btn"
            type="button"
            aria-label={copy.previous}
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            className="sv-testi__btn"
            type="button"
            aria-label={copy.next}
            disabled={index === total - 1}
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
