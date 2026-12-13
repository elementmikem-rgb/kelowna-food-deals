import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { mergedVenuePath } from "@/lib/merged-venue-path";
import type { Metadata } from "next";
import {
  getVenueById,
  getVenueSpecials,
  getVenuePreviousSpecials,
  getVenueEvents,
  getVenuePhotos,
  getVenueMenuItems,
} from "@/lib/venues-data";
import { getCurrentRegion, getRegionById, getRegionContext } from "@/lib/regions";
import { decideVenueRegionRouting, wasEmailedLinkTo } from "@/lib/legacy-region-link";
import { SpecialCard } from "@/components/SpecialCard";
import { EventCard } from "@/components/EventCard";
import { PreviousSpecials } from "@/components/PreviousSpecials";
import { SiteFooter } from "@/components/SiteFooter";
import { GuideLinks } from "@/components/GuideLinks";
import { getGuideLinks } from "@/lib/guide-links";
import { VenuePhotoGallery } from "@/components/VenuePhotoGallery";
import {
  mapsDirectionsUrl,
  mapsReviewsUrl,
  mapsWriteReviewUrl,
  mapsEmbedUrl,
  mapsPlaceUrl,
  provinceFromAddress,
} from "@/lib/google-maps-links";
import { ShareButton } from "@/components/ShareButton";
import { SaveVenueButton } from "@/components/SaveVenueButton";
import { MembersOnlyBadge } from "@/components/MembersOnlyBadge";
import { formatPrice } from "@/lib/format";
import { hoursRows, openingHoursJsonLd } from "@/lib/opening-hours";
import { todayDowInRegion } from "@/lib/time";
import { groupByDayRange, groupEventsByDayRange } from "@/lib/group-days";
import type { Language } from "@/lib/i18n";
import { getEffectiveLanguage } from "@/lib/i18n";
import { venueTitle, venueDescription, areaNameFromBrand } from "@/lib/page-titles";
import { isThinVenuePage } from "@/lib/venue-indexability";
import { TagFilteredGrid } from "@/components/TagFilteredGrid";
import { tagSpecial } from "@/lib/special-tags";
import { AccessibilityNote } from "@/components/AccessibilityNote";
import { getVenueAccessibility } from "@/lib/accessibility-data";
import { accessibilityEnabled } from "@/lib/accessibility";
import { leanNoindex, NOINDEX_FOLLOW } from "@/lib/index-policy";

const content = {
  en: {
    backLink: "← All specials",
    shareText: (name: string, brandName: string) => `Specials & events at ${name} -- ${brandName}:`,
    websiteLabel: "Website",
    menuLabel: "Menu",
    mapsLabel: "Open in Google Maps",
    reviewsLabel: "Search reviews",
    writeReviewLabel: "Write a Google review",
    currentSpecialsHeading: "Current Specials",
    noSpecials: "No current specials on file for this venue.",
    eventsHeading: "Events",
    mapTitle: (name: string) => `Map of ${name}`,
    photosHeading: "Photos",
    photosSubmitted: "Submitted by visitors -- menus, boards, and signage as spotted in the wild.",
    noPhotosPrompt: "No photos yet -- been here recently?",
    noPhotosAddLink: "Add one",
    noPhotosTrail: "and help other visitors picture the place.",
    fullMenuHeading: "Full Menu",
    fullMenuDesc: "Regular menu items spotted by visitors -- not deals, just what’s on offer.",
    claimVenue: "Own this venue? Claim your free listing",
  },
  fr: {
    backLink: "← Tous les spéciaux",
    shareText: (name: string, brandName: string) => `Spéciaux et événements à ${name} -- ${brandName} :`,
    websiteLabel: "Site web",
    menuLabel: "Menu",
    mapsLabel: "Ouvrir dans Google Maps",
    reviewsLabel: "Rechercher des avis",
    writeReviewLabel: "Laisser un avis Google",
    currentSpecialsHeading: "Spéciaux en cours",
    noSpecials: "Aucun spécial en cours pour cet établissement.",
    eventsHeading: "Événements",
    mapTitle: (name: string) => `Carte de ${name}`,
    photosHeading: "Photos",
    photosSubmitted: "Soumises par des visiteurs -- menus, tableaux et affichages repérés sur place.",
    noPhotosPrompt: "Pas encore de photos -- vous y êtes allé récemment ?",
    noPhotosAddLink: "Ajouter une photo",
    noPhotosTrail: "et aidez les autres visiteurs à s’imaginer l’endroit.",
    fullMenuHeading: "Menu complet",
    fullMenuDesc: "Articles du menu repérés par des visiteurs -- pas des offres spéciales, juste ce qui est proposé.",
    claimVenue: "C'est votre établissement? Réclamez votre fiche gratuite",
  },
} as const;

// Per-region correctness requires the request's own domain (getCurrentRegion),
// which forces dynamic rendering -- see app/page.tsx's comment.
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const venue = await getVenueById(Number(id));
  const region = await getCurrentRegion();
  if (!venue || venue.regionId !== region.id) return { title: "Venue not found" };
  const lang = region.language as Language;
  const { timezone } = await getRegionContext(region);
  const [specialsOnFile, menuOnFile, eventsOnFile] = await Promise.all([
    getVenueSpecials(venue.id),
    getVenueMenuItems(venue.id),
    getVenueEvents(venue.id, timezone),
  ]);
  const title = venueTitle({
    name: venue.name,
    brandName: region.brandName,
    language: region.language,
    hasSpecialsOrMenu: specialsOnFile.length > 0 || menuOnFile.length > 0,
  });
  const ogTitle = typeof title === "string" ? venue.name : title.absolute;
  const description = venueDescription({
    name: venue.name,
    address: venue.address,
    language: region.language,
    deals: groupByDayRange(specialsOnFile).map((g) => ({ title: g.title, priceCents: g.priceCents, dayLabel: g.dayLabel })),
  });
  const url = `/${region.slug}/venues/${venue.id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // A page with nothing on it is kept out of the index until the venue has content, and every venue
    // page is kept out while the lean policy is on (lib/index-policy.ts).
    ...(leanNoindex("venue") ||
    isThinVenuePage({ specials: specialsOnFile.length, events: eventsOnFile.length, menuItems: menuOnFile.length })
      ? { robots: NOINDEX_FOLLOW }
      : {}),
    // No explicit `images`: the colocated opengraph-image.tsx (this venue's own card) is attached
    // automatically. Setting images here would override it with the region-wide card.
    openGraph: { title: ogTitle, description, url },
    twitter: { card: "summary_large_image", title: ogTitle, description },
  };
}

export default async function VenuePage({ params }: PageProps) {
  const { id } = await params;
  const venueId = Number(id);
  if (!Number.isInteger(venueId)) notFound();

  const region = await getCurrentRegion();
  const venue = await getVenueById(venueId);
  // A venue that exists but belongs to a different region must 404 here too --
  // otherwise a deep link (or a search-engine-indexed URL) from one domain
  // could still reach another region's venue page directly. The one exception: if we emailed
  // this venue a link to THIS address and the venue was moved to another region afterwards,
  // send the visitor to its current page instead of a dead link (see lib/legacy-region-link.ts).
  if (!venue) {
    const keptPath = await mergedVenuePath(venueId);
    if (keptPath) permanentRedirect(keptPath);
    notFound();
  }
  if (venue.regionId !== region.id) {
    const routing = decideVenueRegionRouting({
      venueRegionId: venue.regionId,
      requestRegionId: region.id,
      wasEmailedThisLink: await wasEmailedLinkTo(venue.id, region.slug),
    });
    const venueRegion = routing === "redirect" ? await getRegionById(venue.regionId) : null;
    if (!venueRegion) notFound();
    redirect(`/${venueRegion.slug}/venues/${venue.id}`);
  }
  const lang = await getEffectiveLanguage(region);

  const { timezone } = await getRegionContext(region);

  const showAccessibility = accessibilityEnabled(region.slug);
  const [venueSpecials, venueEvents, previousSpecials, venuePhotos, venueMenuItems, accessibilityShown] =
    await Promise.all([
      getVenueSpecials(venueId),
      getVenueEvents(venueId, timezone),
      getVenuePreviousSpecials(venueId),
      getVenuePhotos(venueId),
      getVenueMenuItems(venueId),
      showAccessibility ? getVenueAccessibility(venueId) : Promise.resolve([]),
    ]);

  const areaName = areaNameFromBrand(region.brandName);
  // With a Google place ID these open the exact place; without one they fall back to a text search.
  const directionsUrl = mapsDirectionsUrl(venue);
  const reviewsUrl = mapsReviewsUrl(venue, areaName);
  const writeReviewUrl = mapsWriteReviewUrl(venue.googlePlaceId);
  const embedUrl = mapsEmbedUrl({
    address: venue.address,
    googlePlaceId: venue.googlePlaceId,
    embedKey: process.env.NEXT_PUBLIC_GOOGLE_EMBED_KEY,
  });

  const locality = venue.city ?? areaName;
  // venue.address is the full "123 Main St, Peachland, BC V0H 1X7" string, so the
  // city/region/postal tail was being restated by the sibling PostalAddress fields
  // -- and contradicted by them, back when addressLocality was hardcoded to Kelowna.
  const streetAddress = venue.address.split(",")[0].trim();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: venue.name,
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality: locality,
      // Was hardcoded "BC" for every venue, which mislabelled every Ontario, Alberta and Quebec page.
      addressRegion: provinceFromAddress(venue.address),
      addressCountry: "CA",
    },
    hasMap: mapsPlaceUrl(venue.googlePlaceId) ?? undefined,
    url: venue.website ?? undefined,
    telephone: venue.phone ?? undefined,
    openingHoursSpecification: venue.openingHours ? openingHoursJsonLd(venue.openingHours) : undefined,
    menu: venue.menuUrl ?? undefined,
    image:
      venuePhotos.length > 0
        ? `https://${process.env.PATH_BASED_DOMAIN ?? "todaystab.com"}/api/venue-photos/${venuePhotos[0].id}`
        : undefined,
    geo:
      venue.lat !== null && venue.lng !== null
        ? { "@type": "GeoCoordinates", latitude: venue.lat, longitude: venue.lng }
        : undefined,
    hasMenu:
      venueMenuItems.length > 0
        ? {
            "@type": "Menu",
            hasMenuSection: {
              "@type": "MenuSection",
              name: "Full Menu",
              hasMenuItem: venueMenuItems.map((m) => ({
                "@type": "MenuItem",
                name: m.name,
                description: m.description ?? undefined,
                offers:
                  m.priceCents !== null
                    ? {
                        "@type": "Offer",
                        price: (m.priceCents / 100).toFixed(2),
                        priceCurrency: "CAD",
                      }
                    : undefined,
              })),
            },
          }
        : undefined,
  };

  return (
    <div className="flex flex-col flex-1 max-w-5xl mx-auto w-full px-4 py-6 gap-8">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div>
        <Link href={`/${region.slug}`} className="text-sm text-accent-dim hover:underline">
          {content[lang].backLink}
        </Link>
      </div>

      {/* A visitor-submitted photo leads the page when one exists, photo-forward
          rather than buried after the map -- most venues don't have one yet
          (submission-driven), so the header below works fine without it too. */}
      {venuePhotos.length > 0 && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/api/venue-photos/${venuePhotos[0].id}`}
          alt=""
          className="w-full h-56 sm:h-72 object-cover rounded-2xl border border-border"
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 flex flex-col gap-8 min-w-0">
          <header className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-display text-3xl sm:text-4xl text-foreground min-w-0 [overflow-wrap:anywhere]">{venue.name}</h1>
              <div className="flex items-center gap-2 shrink-0 mt-1">
                <SaveVenueButton venueId={venue.id} venueName={venue.name} regionSlug={region.slug} lang={lang} />
                <ShareButton
                  title={venue.name}
                  text={content[lang].shareText(venue.name, region.brandName)}
                  url={`https://${process.env.PATH_BASED_DOMAIN ?? "todaystab.com"}/${region.slug}/venues/${venue.id}`}
                  className="press-pill inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-muted hover:border-muted hover:text-foreground"
                />
              </div>
            </div>
            {venue.membersOnly && (
              <div>
                <MembersOnlyBadge />
              </div>
            )}
            <p className="text-muted text-sm">{venue.address}</p>
            {showAccessibility && <AccessibilityNote venueId={venue.id} shown={accessibilityShown} lang={lang} />}
          </header>

          <section className="flex flex-col gap-3">
            <h2 className="font-display text-2xl text-foreground">{content[lang].currentSpecialsHeading}</h2>
            {venueSpecials.length === 0 ? (
              <p className="text-muted-2 text-sm">{content[lang].noSpecials}</p>
            ) : (
              <TagFilteredGrid
                lang={lang}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                tagLists={groupByDayRange(venueSpecials).map((s) => tagSpecial(s))}
              >
                {groupByDayRange(venueSpecials).map((s) => (
                  <SpecialCard key={s.id} special={s} dayLabel={s.dayLabel} regionSlug={region.slug} lang={lang} />
                ))}
              </TagFilteredGrid>
            )}
          </section>

          {venueEvents.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-display text-2xl text-foreground">{content[lang].eventsHeading}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {groupEventsByDayRange(venueEvents).map((e) => (
                  <EventCard key={e.id} event={e} dayLabel={e.dayLabel} regionSlug={region.slug} lang={lang} />
                ))}
              </div>
            </section>
          )}

          <section className="flex flex-col gap-3">
            <h2 className="font-display text-2xl text-foreground">{content[lang].photosHeading}</h2>
            {venuePhotos.length > 0 ? (
              <>
                <p className="text-sm text-muted-2 -mt-1">
                  {content[lang].photosSubmitted}
                </p>
                <VenuePhotoGallery photos={venuePhotos} venueName={venue.name} />
              </>
            ) : (
              <p className="text-sm text-muted-2 -mt-1">
                {content[lang].noPhotosPrompt}{" "}
                <Link href={`/${region.slug}/submit`} className="text-accent-dim underline">
                  {content[lang].noPhotosAddLink}
                </Link>{" "}
                {content[lang].noPhotosTrail}
              </p>
            )}
          </section>

          {venueMenuItems.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-display text-2xl text-foreground">{content[lang].fullMenuHeading}</h2>
              <p className="text-sm text-muted-2 -mt-1">
                {content[lang].fullMenuDesc}
              </p>
              <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-surface">
                {venueMenuItems.map((m) => {
                  const price = formatPrice(m.priceCents);
                  return (
                    <div key={m.id} className="flex items-start justify-between gap-3 px-4 py-3">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-sm font-medium text-foreground/90">{m.name}</span>
                        {m.description && (
                          <span className="text-xs text-muted">{m.description}</span>
                        )}
                      </div>
                      {price && (
                        <span className="font-mono-tabular text-sm text-muted shrink-0">{price}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <PreviousSpecials specials={previousSpecials} regionSlug={region.slug} lang={lang} />
        </div>

        {/* Sticky action sidebar -- website/menu/phone/maps/reviews/claim, all
            previously a flat wrapped row of underlined links under the title,
            now a single scannable card that stays in view while the specials
            list (the actual reason someone opened this page) scrolls past it. */}
        <aside className="lg:sticky lg:top-6 flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
          <a
            href={directionsUrl}
            data-venue-action="directions"
            data-venue-id={venue.id}
            target="_blank"
            rel="noopener noreferrer"
            className="press-pill rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-background text-center hover:bg-accent-dim"
          >
            {content[lang].mapsLabel}
          </a>
          {/* Moved up to 2nd position (from last, after Website/Menu/Phone/Reviews) and
              given the same bold filled style as Directions above -- it was previously a
              dashed, muted-color link below four outbound-link buttons that have nothing
              to do with being the owner, and data showed only ~7.5% of people who clicked
              through from an outreach email into this page ever found it (see the
              2026-10-06 claim-funnel analysis). */}
          {venue.claimedAt === null && (
            <Link
              href={`/${region.slug}/venues/${venue.id}/claim`}
            data-venue-action="claim"
            data-venue-id={venue.id}
              className="press-pill rounded-full bg-evergreen px-4 py-2.5 text-sm font-medium text-background text-center hover:bg-evergreen/90"
            >
              {content[lang].claimVenue}
            </Link>
          )}
          {venue.website && (
            <a
              href={venue.website}
            data-venue-action="website"
            data-venue-id={venue.id}
              target="_blank"
              rel="noopener noreferrer"
              className="press-pill rounded-full border border-border px-4 py-2.5 text-sm text-foreground text-center hover:border-muted"
            >
              {content[lang].websiteLabel}
            </a>
          )}
          {venue.menuUrl && venue.menuUrl !== venue.website && (
            <a
              href={venue.menuUrl}
            data-venue-action="menu"
            data-venue-id={venue.id}
              target="_blank"
              rel="noopener noreferrer"
              className="press-pill rounded-full border border-border px-4 py-2.5 text-sm text-foreground text-center hover:border-muted"
            >
              {content[lang].menuLabel}
            </a>
          )}
          {venue.phone && (
            <a
              href={`tel:${venue.phone}`}
            data-venue-action="phone"
            data-venue-id={venue.id}
              className="press-pill rounded-full border border-border px-4 py-2.5 text-sm text-foreground text-center hover:border-muted"
            >
              {venue.phone}
            </a>
          )}
          <a
            href={reviewsUrl}
            data-venue-action="reviews"
            data-venue-id={venue.id}
            target="_blank"
            rel="noopener noreferrer"
            className="press-pill rounded-full border border-border px-4 py-2.5 text-sm text-foreground text-center hover:border-muted"
          >
            {content[lang].reviewsLabel}
          </a>
          {writeReviewUrl && (
            <a
              href={writeReviewUrl}
              data-venue-action="write-review"
              data-venue-id={venue.id}
              target="_blank"
              rel="noopener noreferrer"
              className="press-pill rounded-full border border-border px-4 py-2.5 text-sm text-foreground text-center hover:border-muted"
            >
              {content[lang].writeReviewLabel}
            </a>
          )}

          {venue.openingHours && lang !== "fr" && (
            <section aria-label="Opening hours" className="rounded-xl border border-border px-4 py-3 text-sm mt-2">
              <h2 className="font-medium text-foreground mb-2">Hours</h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                {hoursRows(venue.openingHours, todayDowInRegion(timezone)).map((r) => (
                  <div key={r.dow} className="contents">
                    <dt className={r.isToday ? "font-medium text-foreground" : "text-muted"}>{r.day}</dt>
                    <dd className={r.isToday ? "font-medium text-foreground text-right" : "text-right"}>{r.text}</dd>
                  </div>
                ))}
              </dl>
              {venue.openingHoursSource && (
                <p className="mt-2 text-xs text-muted">Hours from {venue.openingHoursSource}. Check with the venue before you go.</p>
              )}
            </section>
          )}

          <div className="rounded-xl overflow-hidden border border-border h-48 mt-2">
            <iframe
              title={content[lang].mapTitle(venue.name)}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={embedUrl}
            />
          </div>
        </aside>
      </div>

      <GuideLinks links={getGuideLinks(region.slug, { kind: "venue" })} lang={lang} />
      <SiteFooter />
    </div>
  );
}
