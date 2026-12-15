import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { offers, services, type OfferId } from "@/config/services";
import { ServicesTracking } from "@/components/services/ServicesTracking";
import {
  CompareSection,
  FaqSection,
  FitSection,
  NextSection,
  NextStepSection,
  OffersSection,
  ProcessSection,
  ProofSection,
  ServicesContact,
  ServicesHero,
  SocialProofSection,
  type SocialProofQuote,
} from "@/components/services/sections";
import { JsonLd } from "@/components/ui/JsonLd";
import { getClientWork, getProjects, getPublishedCases } from "@/lib/content";
import { getMessages, isLocale, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getMessages(locale).services;
  return pageMetadata({ locale, path: "/services", title: copy.seoTitle, description: copy.description, ogTitle: copy.ogTitle });
}

// Hero · Social proof · Next step CTA · 01 Offers · 02 Who it's for · 03 Your options ·
// 04 How I work · 05 Proof · 06 What happens next · 07 Questions · 08 Contact (form).
export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const copy = messages.services;
  const url = `${site.url}${localePath(locale, "/services")}`;
  const offerNames = Object.fromEntries(offers.map((offer) => [offer.id, copy.offers.items[offer.id].name])) as Record<OfferId, string>;
  const published = new Set(getPublishedCases(locale).map((study) => study.slug));
  const clients = getClientWork(locale);
  const quotes: SocialProofQuote[] = services.testimonials.map((item) => ({
    excerpt: item.excerpt[locale],
    name: item.name,
    role: item.role[locale],
    translated: item.original !== locale,
    lang: locale,
  }));

  const person = { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...offers.map((offer) => {
              const item = copy.offers.items[offer.id];
              return {
                "@type": "Service",
                "@id": `${url}#${offer.anchor}`,
                name: item.name,
                description: item.result,
                url: `${url}#${offer.anchor}`,
                provider: person,
                areaServed: { "@type": "Place", name: "Worldwide" },
                offers: {
                  "@type": "Offer",
                  priceCurrency: "USD",
                  ...(offer.from
                    ? { priceSpecification: { "@type": "PriceSpecification", minPrice: offer.price, priceCurrency: "USD" } }
                    : { price: offer.price }),
                },
              };
            }),
            {
              "@type": "FAQPage",
              url,
              inLanguage: locale,
              mainEntity: copy.faq.items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ],
        }}
      />
      <ServicesTracking locale={locale} />
      <ServicesHero copy={copy.hero} />
      <SocialProofSection copy={copy.socialProof} quotes={quotes} />
      <NextStepSection locale={locale} copy={copy.nextStep} />
      <OffersSection locale={locale} copy={copy.offers} />
      <FitSection copy={copy.fit} />
      <CompareSection copy={copy.compare} />
      <ProcessSection copy={copy.process} how={messages.home.how} />
      <ProofSection
        locale={locale}
        copy={copy.proof}
        projects={getProjects(locale)}
        published={published}
        rowAriaLabel={messages.home.work.rowAriaLabel}
        clients={clients}
        clientsCopy={messages.work.index.clients}
      />
      <NextSection copy={copy.next} />
      <FaqSection copy={copy.faq} />
      <ServicesContact
        locale={locale}
        copy={copy.contact}
        formCopy={copy.form}
        offerNames={offerNames}
        mailCopy={messages.home.contact}
      />
    </>
  );
}
