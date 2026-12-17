import { areaNameFromBrand } from "@/lib/page-titles";
import type { Metadata } from "next";
import { getRecurringEvents, getUpcomingOneOffEvents } from "@/lib/events-data";
import { getCurrentRegion, getRegionContext } from "@/lib/regions";
import { EventsBoard } from "@/components/EventsBoard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TipJar } from "@/components/TipJar";
import { SubmitEventCTA } from "@/components/SubmitEventCTA";
import { FAQSection } from "@/components/FAQSection";
import { getEffectiveLanguage } from "@/lib/i18n";
import { getLandingPageCounts, isEmptyEventsPage } from "@/lib/landing-page-content";
import { buildEventsJsonLd, buildBreadcrumbJsonLd, SITE_URL, regionOgImages } from "@/lib/seo";
import { leanNoindex, NOINDEX_FOLLOW } from "@/lib/index-policy";

// Per-region correctness requires the request's own domain (getCurrentRegion),
// which forces dynamic rendering -- see app/page.tsx's comment.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const region = await getCurrentRegion();
  const areaName = areaNameFromBrand(region.brandName);
  const title = `${areaName} Live Music & Events Tonight`;
  const description = `Live music, trivia, karaoke, and sports nights happening at ${areaName} bars and restaurants -- checked and verified, not a stale calendar.`;
  // No events at all in this region: the page stays live but out of Google's index.
  const empty = isEmptyEventsPage(await getLandingPageCounts(region.id));
  return {
    title,
    description,
    robots: empty || leanNoindex("events") ? NOINDEX_FOLLOW : undefined,
    alternates: { canonical: `/${region.slug}/events` },
    openGraph: { title, description, url: `/${region.slug}/events`, images: regionOgImages(region.slug) },
  };
}

export default async function EventsPage() {
  const region = await getCurrentRegion();
  const lang = await getEffectiveLanguage(region);
  const { timezone, province } = await getRegionContext(region);
  const areaName = areaNameFromBrand(region.brandName);
  const [recurring, upcoming] = await Promise.all([
    getRecurringEvents(region.id),
    getUpcomingOneOffEvents(region.id, timezone),
  ]);
  const jsonLd = buildEventsJsonLd([...recurring, ...upcoming], region.brandName, timezone, province.code, region.slug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(SITE_URL, [
    { name: "Home", path: "/" },
    { name: region.brandName, path: `/${region.slug}` },
    { name: "Events", path: `/${region.slug}/events` },
  ]);

  return (
    <div className="flex flex-col flex-1 max-w-5xl mx-auto w-full px-4 py-6 gap-10">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader
        active="events"
        heading={`${areaName} Live Music & Events Tonight`}
        subtitle="Live music, trivia, and karaoke nights around town -- verified, not guessed."
        viewToggle
      />

      <SubmitEventCTA regionSlug={region.slug} />

      <EventsBoard
        recurring={recurring}
        upcoming={upcoming}
        timezone={timezone}
        regionSlug={region.slug}
        lang={lang}
        regionLat={region.lat}
        regionLng={region.lng}
      />

      <TipJar regionSlug={region.slug} lang={lang} />
      <FAQSection lang={lang} />
      <SiteFooter />
    </div>
  );
}
