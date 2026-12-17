import { getSpecialsWithVenueForDay, getActiveVenueCities } from "@/lib/data";
import { getActiveCategorySponsors } from "@/lib/sponsored-data";
import { getCurrentRegion, getRegionContext } from "@/lib/regions";
import { SpecialsBoard } from "@/components/SpecialsBoard";
import { TipJar } from "@/components/TipJar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AboutSection } from "@/components/AboutSection";
import { AreaLinks } from "@/components/AreaLinks";
import { GuideLinks } from "@/components/GuideLinks";
import { getGuideLinks } from "@/lib/guide-links";
import { getTownsForRegion } from "@/lib/towns";
import { getNearbyRegions } from "@/lib/nearby-regions";
import { getAccessibleVenueIds } from "@/lib/accessibility-data";
import { getTagPageSlugsForRegion } from "@/lib/tag-pages-data";
import { areaNameFromBrand } from "@/lib/page-titles";
import { FAQSection } from "@/components/FAQSection";
import { HomeIntroCallout } from "@/components/HomeIntroCallout";
import { PushOptIn } from "@/components/PushOptIn";
import { RegionChatBox } from "@/components/RegionChatBox";
import { buildSpecialsJsonLd } from "@/lib/seo";
import { VenueDirectory } from "@/components/VenueDirectory";
import { getLiveVenues } from "@/lib/live-venues";
import { t, getEffectiveLanguage } from "@/lib/i18n";
import { todayDowInRegion } from "@/lib/time";

// Per-region correctness requires reading the request's own domain
// (getCurrentRegion, via proxy.ts's x-region-id header) rather than a single
// static "primary" region -- this necessarily forces dynamic rendering
// (no ISR) now that a second region is genuinely live. See lib/regions.ts.
export const dynamic = "force-dynamic";

export default async function Home() {
  const region = await getCurrentRegion();
  const lang = await getEffectiveLanguage(region);
  const { timezone, province } = await getRegionContext(region);
  const today = todayDowInRegion(timezone);
  const [specials, categorySponsors, areas, towns, nearby, tagPages, accessibleVenueIds, liveVenues] = await Promise.all([
    getSpecialsWithVenueForDay(region.id, today),
    getActiveCategorySponsors([region.id]),
    getActiveVenueCities(region.id),
    getTownsForRegion(region.id, region.slug, areaNameFromBrand(region.brandName)),
    getNearbyRegions(region),
    region.language === "fr" ? Promise.resolve([]) : getTagPageSlugsForRegion(region.id),
    getAccessibleVenueIds(region.id),
    getLiveVenues(region.id),
  ]);

  const jsonLd = buildSpecialsJsonLd(specials, region.brandName, timezone, province.code);

  return (
    <div className="flex flex-col flex-1 max-w-5xl mx-auto w-full px-4 py-4 sm:py-6 gap-5 sm:gap-10">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader
        active="specials"
        subtitle={t(lang).verified.subtitle}
        viewToggle
      />

      <HomeIntroCallout regionSlug={region.slug} lang={lang} />

      <PushOptIn regionId={region.id} />

      <SpecialsBoard
        specials={specials}
        categorySponsors={categorySponsors}
        timezone={timezone}
        regionSlug={region.slug}
        lang={lang}
        regionLat={region.lat}
        regionLng={region.lng}
        accessibleVenueIds={accessibleVenueIds}
      />

      <TipJar
        regionSlug={region.slug}
        lang={lang}
        stats={{
          specials: specials.length,
          places: new Set(specials.map((s) => s.venueId)).size,
          cheapestCents: specials.reduce<number | null>(
            (min, s) => (s.priceCents != null && (min == null || s.priceCents < min) ? s.priceCents : min),
            null,
          ),
        }}
      />
      <GuideLinks links={getGuideLinks(region.slug, { kind: "home" })} lang={lang} />
      <AreaLinks regionSlug={region.slug} regionBrand={region.brandName} towns={towns} nearby={nearby} lang={lang} />
      <VenueDirectory regionSlug={region.slug} areaName={areaNameFromBrand(region.brandName)} venues={liveVenues} lang={lang} />
      <AboutSection brandName={region.brandName} areas={areas} regionSlug={region.slug} lang={lang} tagPages={tagPages} />
      <FAQSection lang={lang} />
      <SiteFooter />

      <RegionChatBox regionId={region.id} lang={lang} />
    </div>
  );
}
