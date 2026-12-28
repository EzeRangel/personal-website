import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookedTracking } from "@/components/services/ServicesTracking";
import { Cursor } from "@/components/ui/Cursor";
import { getMessages, isLocale, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/booked">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getMessages(locale).services.booked;
  return pageMetadata({ locale, path: "/services/booked", title: copy.seoTitle, description: copy.text, noindex: true });
}

// Confirmation after booking the 20-minute call. Not linked yet: redirecting from Cal.com needs its
// Teams plan. noindex, not in the sitemap.
export default async function BookedPage({ params }: PageProps<"/[locale]/services/booked">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getMessages(locale).services.booked;

  return (
    <div className="pg">
      <BookedTracking locale={locale} />
      <section className="nf" aria-labelledby="bk-title">
        <p className="er-meta" style={{ margin: 0 }}>
          {copy.kicker}
        </p>
        <h1 className="er-h1" id="bk-title">
          {copy.title}
          <Cursor variant="serif" />
        </h1>
        <p className="er-lead">{copy.text}</p>
        <p style={{ margin: "var(--space-4) 0 0" }}>
          <Link className="sv-textlink" href={localePath(locale, "/work/fiscalio")}>
            {copy.next}
          </Link>
        </p>
      </section>
    </div>
  );
}
