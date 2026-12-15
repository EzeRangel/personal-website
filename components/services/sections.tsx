// /services, section by section. Layout and classes follow the approved design board
// ("ezerangel.com — Inicio y caso de proyecto" › Services); styles live in styles/services.css.
import Link from "next/link";
import { site } from "@/config/site";
import { formatUsd, offers, services } from "@/config/services";
import { socialLinks } from "@/lib/social";
import { CopyEmail } from "@/components/home/CopyEmail";
import { InquiryForm } from "@/components/services/InquiryForm";
import { OfferLink } from "@/components/services/OfferLink";
import { Cursor } from "@/components/ui/Cursor";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StatusChip } from "@/components/ui/StatusChip";
import { ClientTable } from "@/components/work/ClientTable";
import type { ClientEntry, Project } from "@/lib/content";
import { format, localePath, type Locale, type Messages } from "@/lib/i18n";

type Copy = Messages["services"];

export function ServicesHero({ copy }: { copy: Copy["hero"] }) {
  return (
    <div className="pg">
      <section className="sv-hero" aria-labelledby="hero-title">
        <h1 className="er-h1" id="hero-title">
          {copy.title.before}
          <em className="er-em">{copy.title.emphasis}</em>
          {copy.title.after}
          <Cursor variant="serif" />
        </h1>
        <p className="er-lead">{copy.lead}</p>
        <div className="sv-hero__actions">
          <div className="sv-ctas">
            <a className="er-btn er-btn--primary" href="#contact" data-track="cta_click" data-track-cta-id="hero_primary" data-track-location="hero">
              {copy.cta} <span className="er-btn__arrow" aria-hidden="true">→</span>
            </a>
            <a className="sv-textlink" href="#offers" data-track="cta_click" data-track-cta-id="hero_prices" data-track-location="hero">
              {copy.prices}
            </a>
          </div>
          <p className="er-small sv-hero__note">{copy.note}</p>
        </div>
      </section>
    </div>
  );
}

export type SocialProofQuote = {
  excerpt: { before: string; emphasis: string; after: string };
  name: string;
  role: string;
  translated: boolean;
  lang: Locale;
};

// Proof band under the hero: surface panel, label rail on the left, quote(s) on the right and a
// closing data line. One testimonial today; more would stack in the same list.
export function SocialProofSection({ copy, quotes }: { copy: Copy["socialProof"]; quotes: SocialProofQuote[] }) {
  if (quotes.length === 0) return null;
  return (
    <section className="sv-social" aria-labelledby="social-title">
      <div className="pg sv-social__inner">
        <h2 className="sv-social__label" id="social-title">
          <span className="sv-social__mark" aria-hidden="true" />
          {copy.label}
        </h2>
        <div className="sv-social__list">
          {quotes.map((item) => (
            <figure key={item.name} className="sv-social__quote">
              <blockquote lang={item.lang}>
                “{item.excerpt.before}
                <em className="er-em">{item.excerpt.emphasis}</em>
                {item.excerpt.after}”
              </blockquote>
              <figcaption className="sv-social__who">
                <span className="sv-social__name">{item.name}</span>
                <span className="er-small">{item.role}</span>
                {item.translated && (
                  <span className="sv-quote__meta">
                    <span className="er-meta">{copy.translated}</span>
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const diagnosis = offers.find((offer) => offer.id === "diagnosis")!;

// CTA between the testimonial and the offer ladder: the concrete, low-risk first step.
export function NextStepSection({ locale, copy }: { locale: Locale; copy: Copy["nextStep"] }) {
  const servicesPath = localePath(locale, "/services");
  return (
    <div className="pg">
      <section className="pg-sec sv-nextstep" aria-labelledby="nextstep-title">
        <div className="sv-nextstep__panel">
          <h2 className="sv-nextstep__title" id="nextstep-title">
            {copy.title}
            <Cursor variant="serif" />
          </h2>
          <p className="er-lead sv-nextstep__text">{copy.text}</p>
          <div className="sv-ctas">
            <OfferLink
              className="er-btn er-btn--primary"
              href={`${servicesPath}?offer=${diagnosis.id}#contact`}
              offer={diagnosis.id}
              position={diagnosis.position}
              priceFrom={diagnosis.price}
            >
              {copy.cta} <span className="er-btn__arrow" aria-hidden="true">→</span>
            </OfferLink>
            <a
              className="sv-textlink"
              href="#offers"
              data-track="cta_click"
              data-track-cta-id="next_step_offers"
              data-track-location="next_step"
            >
              {copy.offers}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function FitSection({ copy }: { copy: Copy["fit"] }) {
  return (
    <div className="pg">
      <section className="pg-sec" id="fit" aria-labelledby="fit-title">
        <SectionLabel number={2}>{copy.label}</SectionLabel>
        <div className="sv-intro">
          <h2 className="er-h2" id="fit-title">
            {copy.title}
          </h2>
        </div>
        <div className="sv-fit">
          <div className="sv-fit__col">
            <h3 className="er-h3">{copy.yes.title}</h3>
            <ul className="sv-checks">
              {copy.yes.items.map((item) => (
                <li key={item}>
                  <span className="sv-mark" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="sv-fit__col">
            <h3 className="er-h3">{copy.no.title}</h3>
            <ul className="sv-checks sv-checks--no">
              {copy.no.items.map((item) => (
                <li key={item}>
                  <span className="sv-mark sv-mark--no" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export function OffersSection({ locale, copy }: { locale: Locale; copy: Copy["offers"] }) {
  const servicesPath = localePath(locale, "/services");
  return (
    <div className="pg">
      <section className="pg-sec" id="offers" aria-labelledby="offers-title">
        <SectionLabel number={1}>{copy.label}</SectionLabel>
        <div className="sv-intro">
          <h2 className="er-h2" id="offers-title">
            {copy.title}
          </h2>
          <p className="er-lead">{copy.lead}</p>
        </div>
        <ol className="sv-offers">
          {offers.map((offer, index) => {
            const item = copy.items[offer.id];
            return (
              <li key={offer.id} className="sv-offer" id={offer.anchor} data-offer-id={offer.id} data-offer-position={offer.position}>
                <div className="sv-offer__main">
                  <p className="sv-offer__kicker">
                    <span className="sv-offer__num">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.name}</span>
                  </p>
                  <h3 className="sv-offer__result">{item.result}</h3>
                  <p className="sv-offer__pitch">{item.pitch}</p>
                  <div className="sv-offer__incl">
                    {item.groups.map((group, groupIndex) => (
                      <div key={groupIndex} className="sv-incl">
                        <h4 className="sv-incl__title">{group.title || copy.includes}</h4>
                        <ul className="sv-list">
                          {group.items.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {item.requirement && <p className="er-small sv-offer__req">{item.requirement}</p>}
                  </div>
                </div>
                <div className="sv-offer__buy">
                  <p className="er-meta sv-offer__time">{item.timeline}</p>
                  <div className="sv-price">
                    <p className="sv-price__amount">{format(item.price, { price: formatUsd(offer.price) })}</p>
                    <p className="er-small sv-price__note">{item.priceNote}</p>
                  </div>
                  <OfferLink
                    className="er-btn er-btn--secondary"
                    href={`${servicesPath}?offer=${offer.id}#contact`}
                    offer={offer.id}
                    position={offer.position}
                    priceFrom={offer.price}
                  >
                    {item.cta} <span className="er-btn__arrow" aria-hidden="true">→</span>
                  </OfferLink>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="sv-below">
          <p className="er-small">{copy.pricesNote}</p>
          <aside className="sv-launch" aria-labelledby="lc-title">
            <div className="sv-launch__head">
              <h3 className="er-h3 sv-launch__title" id="lc-title">
                {services.launchSpotsOpen ? copy.launchClients.title : copy.launchClients.closed}
              </h3>
            </div>
            {services.launchSpotsOpen && <p className="sv-launch__text">{copy.launchClients.text}</p>}
          </aside>
          <p style={{ margin: 0 }}>
            <a
              className="sv-textlink"
              href="#offer-diagnosis"
              data-track="cta_click"
              data-track-cta-id="offers_diagnosis_link"
              data-track-location="offers"
            >
              {copy.notSure}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

export function CompareSection({ copy }: { copy: Copy["compare"] }) {
  const { columns } = copy;
  return (
    <div className="pg">
      <section className="pg-sec" id="compare" aria-labelledby="compare-title">
        <SectionLabel number={3}>{copy.label}</SectionLabel>
        <div className="sv-intro">
          <h2 className="er-h2" id="compare-title">
            {copy.title}
          </h2>
          <p className="er-lead">{copy.lead}</p>
        </div>
        <table className="sv-table">
          <caption className="er-sr">{copy.title}</caption>
          <thead>
            <tr>
              <th scope="col">{columns.option}</th>
              <th scope="col">{columns.get}</th>
              <th scope="col">{columns.cost}</th>
            </tr>
          </thead>
          <tbody>
            {[...copy.rows, copy.me].map((row, index) => (
              <tr key={row.option} className={index === copy.rows.length ? "sv-me" : undefined}>
                <th scope="row">{row.option}</th>
                <td data-label={columns.get}>{row.get}</td>
                <td data-label={columns.cost}>{row.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="sv-after" style={{ marginBottom: 0 }}>
          <a
            className="sv-textlink"
            href="#offer-diagnosis"
            data-track="cta_click"
            data-track-cta-id="compare_diagnosis_link"
            data-track-location="compare"
          >
            {copy.after}
          </a>
        </p>
      </section>
    </div>
  );
}

// The four steps of the Home, word for word, each tied to its offer.
const stepOffers = ["offer-diagnosis", "offer-first-version", "offer-launch", "offer-support"];

export function ProcessSection({ copy, how }: { copy: Copy["process"]; how: Messages["home"]["how"] }) {
  return (
    <div className="pg">
      <section className="pg-sec" id="process" aria-labelledby="process-title">
        <SectionLabel number={4}>{copy.label}</SectionLabel>
        <div className="sv-intro">
          <h2 className="er-h2" id="process-title">
            {copy.title}
          </h2>
        </div>
        <ol className="er-steps">
          {how.steps.map((step, index) => (
            <li key={step.title} className="er-step">
              <span className="er-step__num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="er-step__title">{step.title}</h3>
              <p className="er-step__text">{step.text}</p>
              <a
                className="sv-tag"
                href={`#${stepOffers[index]}`}
                data-track="cta_click"
                data-track-cta-id={`process_step_${index + 1}`}
                data-track-location="process"
              >
                → {copy.tags[index]}
              </a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function ProofSection({
  locale,
  copy,
  projects,
  published,
  rowAriaLabel,
  clients,
  clientsCopy,
}: {
  locale: Locale;
  copy: Copy["proof"];
  projects: Project[];
  published: Set<string>;
  rowAriaLabel: string;
  clients: ClientEntry[];
  clientsCopy: Messages["work"]["index"]["clients"];
}) {
  return (
    <div className="pg">
      <section className="pg-sec" id="proof" aria-labelledby="proof-title">
        <SectionLabel number={5}>{copy.label}</SectionLabel>
        <div className="sv-intro">
          <h2 className="er-h2" id="proof-title">
            {copy.title}
          </h2>
          <p className="er-lead">{copy.lead}</p>
        </div>
        <ul className="sv-rows">
          {projects.map((project) => {
            const href = published.has(project.slug) ? localePath(locale, `/work/${project.slug}`) : null;
            const betaUsers = project.slug === "fiscalio" ? services.fiscalioBetaUsers : null;
            const content = (
              <>
                <span>
                  <span className="sv-row__name">{project.name}</span>
                  <span className="sv-row__line">{project.line}</span>
                  {betaUsers !== null && (
                    <span className="sv-row__data">{format(copy.betaUsers, { count: betaUsers.toLocaleString("en-US") })}</span>
                  )}
                </span>
                <span className="sv-row__year">{project.year}</span>
                <StatusChip>{project.status}</StatusChip>
                <span className="er-project__arrow" aria-hidden="true">
                  {href ? "→" : ""}
                </span>
              </>
            );
            return (
              <li key={project.slug}>
                {href ? (
                  <Link
                    className="sv-row"
                    href={href}
                    aria-label={format(rowAriaLabel, { name: project.name })}
                    data-track="case_open"
                    data-track-project={project.slug}
                    data-track-location="services"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="sv-row">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
        {clients.length > 0 && (
          <div className="sv-proof">
            <div className="sv-clients">
              <ClientTable clients={clients} copy={clientsCopy} />
            </div>
          </div>
        )}
        <div className="pg-more" style={{ justifyContent: "flex-start", marginTop: "var(--space-8)" }}>
          <Link
            className="er-btn er-btn--secondary"
            href={localePath(locale, "/work")}
            data-track="cta_click"
            data-track-cta-id="all_work"
            data-track-location="proof"
          >
            {copy.allWork} <span className="er-btn__arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export function NextSection({ copy }: { copy: Copy["next"] }) {
  return (
    <div className="pg">
      <section className="pg-sec" id="next" aria-labelledby="next-title">
        <SectionLabel number={6}>{copy.label}</SectionLabel>
        <div className="sv-intro">
          <h2 className="er-h2" id="next-title">
            {copy.title}
          </h2>
        </div>
        <ol className="er-steps sv-steps3">
          {copy.steps.map((step, index) => (
            <li key={step} className="er-step">
              <span className="er-step__num">{String(index + 1).padStart(2, "0")}</span>
              <p className="er-step__text" style={{ marginTop: "var(--space-3)" }}>
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function FaqSection({ copy }: { copy: Copy["faq"] }) {
  return (
    <div className="pg">
      <section className="pg-sec" id="faq" aria-labelledby="faq-title">
        <div className="pg-grid">
          <div className="pg-full">
            <SectionLabel number={7}>{copy.label}</SectionLabel>
          </div>
          <div className="pg-side">
            <h2 className="er-h2" id="faq-title" style={{ marginTop: "var(--space-6)" }}>
              {copy.title}
            </h2>
          </div>
          <div className="pg-main" style={{ marginTop: "var(--space-6)" }}>
            {/* <details> works without JavaScript. */}
            <div className="sv-faq">
              {copy.items.map((item, index) => (
                <details key={item.q} open={index === 0} data-faq-id={`q${index + 1}`}>
                  <summary>
                    <span className="sv-faq__num">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.q}</span>
                  </summary>
                  <p className="sv-faq__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ServicesContact({
  locale,
  copy,
  formCopy,
  offerNames,
  mailCopy,
}: {
  locale: Locale;
  copy: Copy["contact"];
  formCopy: Copy["form"];
  offerNames: Record<(typeof offers)[number]["id"], string>;
  mailCopy: Messages["home"]["contact"];
}) {
  return (
    <div className="pg">
      <section className="pg-sec" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className="sv-contact">
          <div className="pg-full" style={{ gridColumn: "1 / -1" }}>
            <SectionLabel number={8}>{copy.label}</SectionLabel>
          </div>
          <div className="sv-contact__side">
            <h2 className="er-h2" id="contact-title">
              {copy.title}
            </h2>
            <p className="er-lead">{copy.text}</p>
            <div className="sv-contact__alts">
              {services.bookingUrl && (
                <div className="sv-contact__alt">
                  <a className="sv-textlink" href={services.bookingUrl} data-track="booking_click" data-track-location="contact">
                    {copy.book}
                  </a>
                </div>
              )}
              <div className="sv-contact__alt">
                <p className="er-small">{copy.writeTo}</p>
                <div className="sv-mailrow">
                  <a className="er-contact__address" href={`mailto:${site.email}`} data-track="email_click" data-track-location="contact">
                    {site.email}
                  </a>
                  <CopyEmail email={site.email} labels={mailCopy} location="contact" />
                </div>
              </div>
            </div>
            <p className="er-small sv-recruit">
              {copy.recruit.text}
              <Link className="er-link" href={localePath(locale, "/about")}>
                {copy.recruit.link}
              </Link>
            </p>
            <ul className="er-social">
              {socialLinks.map((item) => (
                <li key={item.network}>
                  <a href={item.href} rel="me" data-track="social_click" data-track-network={item.network}>
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="sv-formwrap">
            <InquiryForm
              locale={locale}
              copy={formCopy}
              offerNames={offerNames}
              email={site.email}
              privacyHref={localePath(locale, "/privacy")}
              bookingUrl={services.bookingUrl}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
