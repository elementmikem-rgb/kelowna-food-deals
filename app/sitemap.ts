import type { MetadataRoute } from "next";
import { db, venues, specials, events, regions } from "@/db";
import { and, eq, isNull, max } from "drizzle-orm";
import { getBlogPostsForRegion, blogLastModified, isCanonicalBlogCopy } from "@/lib/blog-data";
import {
  getLandingPageCountsByRegion,
  isEmptyCategoryPage,
  isEmptyEventsPage,
  isEmptyEventTypePage,
  type LandingPageCounts,
} from "@/lib/landing-page-content";
import { selectSitemapVenues } from "@/lib/sitemap-venues";
import { DAY_SLUGS } from "@/lib/day-slugs";
import { CATEGORY_SLUGS } from "@/lib/category-slugs";
import { getTagPageSlugsByRegion } from "@/lib/tag-pages-data";
import { EVENT_TYPE_SLUGS } from "@/lib/event-type-slugs";
import { getTownsByRegion } from "@/lib/towns";
import { areaNameFromBrand } from "@/lib/page-titles";

// Without this, Next prerenders the sitemap once at build time and it never
// regenerates -- venues added by the nightly cron wouldn't appear until the
// next deploy, and lastModified would freeze to the build timestamp forever.
export const revalidate = 3600;

const SITE_URL = `https://${process.env.PATH_BASED_DOMAIN ?? "todaystab.com"}`;

// One combined sitemap for the whole consolidated domain -- unlike the old
// per-domain setup, sitemap.xml has no region segment of its own to resolve
// a "current" region from, so it lists every active region's pages under
// its own /{slug}/... prefix instead of just one.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const activeRegions = await db.select().from(regions).where(eq(regions.active, true));
  // Town landing pages (/kelowna/west-kelowna) -- one query for every region, not one each.
  const townsByRegion = await getTownsByRegion(
    activeRegions.map((r) => ({ id: r.id, slug: r.slug, areaName: areaNameFromBrand(r.brandName) }))
  );

  // Beer / wine / cocktail landing pages, only for regions that have enough such specials.
  const tagPagesByRegion = await getTagPageSlugsByRegion(activeRegions.filter((r) => r.language !== "fr").map((r) => r.id));

  // Category and event pages with nothing on them on any day are noindex (lib/landing-page-content.ts),
  // so they are left out here too.
  const countsByRegion = await getLandingPageCountsByRegion(activeRegions.map((r) => r.id));

  const lastVerifiedRows = await db
    .select({ venueId: specials.venueId, lastVerifiedAt: max(specials.lastVerifiedAt) })
    .from(specials)
    .where(isNull(specials.archivedAt))
    .groupBy(specials.venueId);
  const lastVerifiedByVenue = new Map<number, Date>(
    lastVerifiedRows.flatMap((r) => (r.venueId !== null && r.lastVerifiedAt ? [[r.venueId, new Date(r.lastVerifiedAt)] as [number, Date]] : []))
  );
  const eventVerifiedRows = await db
    .select({ venueId: events.venueId, lastVerifiedAt: max(events.lastVerifiedAt) })
    .from(events)
    .where(isNull(events.archivedAt))
    .groupBy(events.venueId);
  const eventVerifiedByVenue = new Map<number, Date>(
    eventVerifiedRows.flatMap((r) => (r.venueId !== null && r.lastVerifiedAt ? [[r.venueId, new Date(r.lastVerifiedAt)] as [number, Date]] : []))
  );

  const entries: MetadataRoute.Sitemap = [];

  for (const region of activeRegions) {
    const BASE_URL = `${SITE_URL}/${region.slug}`;

    const activeVenues = await db
      .select({ id: venues.id })
      .from(venues)
      .where(and(eq(venues.active, true), eq(venues.regionId, region.id)));

    for (const town of townsByRegion.get(region.id) ?? []) {
      entries.push({ url: `${BASE_URL}/${town.slug}`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 });
    }

    const counts = countsByRegion.get(region.id);
    const hasContent = (empty: (c: LandingPageCounts) => boolean) => counts !== undefined && !empty(counts);

    entries.push(
      { url: BASE_URL, lastModified: new Date(), changeFrequency: "hourly", priority: 1 },
      ...(hasContent(isEmptyEventsPage)
        ? [{ url: `${BASE_URL}/events`, lastModified: new Date(), changeFrequency: "hourly" as const, priority: 0.8 }]
        : []),
      // Per-day-of-week and per-category landing pages (e.g. /kelowna/saturday,
      // /kelowna/wing-night) -- built to target long-tail "[region] happy hour
      // [day/category]" searches the single all-days-all-categories home page
      // can't rank for on its own. Both served by app/[region]/[slug]/page.tsx.
      ...DAY_SLUGS.map((slug) => ({
        url: `${BASE_URL}/${slug}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
      ...Object.entries(CATEGORY_SLUGS)
        .filter(([, category]) => hasContent((c) => isEmptyCategoryPage(c, category)))
        .map(([slug]) => ({
        url: `${BASE_URL}/${slug}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
      ...(tagPagesByRegion.get(region.id) ?? []).map((slug) => ({
        url: `${BASE_URL}/${slug}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
      // Per-event-type landing pages (e.g. /kelowna/events/trivia) -- same reasoning
      // as the category pages above, targeting "[event type] [region] [day]" searches
      // (autosuggest research 2026-10-01 confirmed real day-specific demand for all three).
      ...Object.entries(EVENT_TYPE_SLUGS)
        .filter(([, eventType]) => hasContent((c) => isEmptyEventTypePage(c, eventType)))
        .map(([slug]) => ({
        url: `${BASE_URL}/events/${slug}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
      { url: `${BASE_URL}/monthly`, lastModified: new Date(), changeFrequency: "daily", priority: 0.5 },
      { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
      // Not listed here: /archive, /submit, /advertise and /privacy all set robots: { index: false }
      // -- a noindex page has no business in a sitemap, and listing /archive is exactly what
      // triggered Google Search Console's "excluded by noindex tag" warning for every region
      // (2026-09-20). The last three are near-identical in all ~98 regions, so they only dilute
      // the crawl budget Google gives the site.
    );

    for (const v of selectSitemapVenues(activeVenues, lastVerifiedByVenue, eventVerifiedByVenue)) {
      entries.push({
        url: `${BASE_URL}/venues/${v.id}`,
        lastModified: v.lastModified,
        changeFrequency: "daily",
        priority: 0.6,
      });
    }

    // A site-wide post renders under every region but only its canonical copy is listed.
    for (const p of getBlogPostsForRegion(region.slug).filter((post) => isCanonicalBlogCopy(post, region.slug))) {
      entries.push({
        url: `${BASE_URL}/blog/${p.slug}`,
        lastModified: blogLastModified(p),
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  }

  return [{ url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 }, ...entries];
}
