import type { MetadataRoute } from "next";
import { db, regions } from "@/db";
import { eq } from "drizzle-orm";
import { getBlogPostsForRegion, blogLastModified, isCanonicalBlogCopy, hasOwnBlogPosts } from "@/lib/blog-data";
import {
  getLandingPageCountsByRegion,
  isEmptyCategoryPage,
  isEmptyEventsPage,
  isEmptyEventTypePage,
  type LandingPageCounts,
} from "@/lib/landing-page-content";
import { getLiveVenuesByRegion } from "@/lib/live-venues";
import { regionPageEntries } from "@/lib/sitemap-entries";
import { isSmallRegion } from "@/lib/region-size";
import { CATEGORY_SLUGS } from "@/lib/category-slugs";
import { getTagPageSlugsByRegion } from "@/lib/tag-pages-data";
import { EVENT_TYPE_SLUGS } from "@/lib/event-type-slugs";
import { getTownsByRegion } from "@/lib/towns";
import { areaNameFromBrand } from "@/lib/page-titles";
import { LEAN_INDEX, leanNoindex } from "@/lib/index-policy";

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

  const liveByRegion = await getLiveVenuesByRegion(activeRegions.map((r) => r.id));

  const entries: MetadataRoute.Sitemap = [];

  for (const region of activeRegions) {
    const BASE_URL = `${SITE_URL}/${region.slug}`;

    const liveVenues = liveByRegion.get(region.id) ?? [];
    const counts = countsByRegion.get(region.id);
    const hasContent = (empty: (c: LandingPageCounts) => boolean) => counts !== undefined && !empty(counts);

    entries.push(
      ...regionPageEntries({
        baseUrl: BASE_URL,
        townSlugs: (townsByRegion.get(region.id) ?? []).map((t) => t.slug),
        hasEventsPage: hasContent(isEmptyEventsPage),
        categorySlugs: Object.entries(CATEGORY_SLUGS)
          .filter(([, category]) => hasContent((c) => isEmptyCategoryPage(c, category)))
          .map(([slug]) => slug),
        tagSlugs: tagPagesByRegion.get(region.id) ?? [],
        eventTypeSlugs: Object.entries(EVENT_TYPE_SLUGS)
          .filter(([, eventType]) => hasContent((c) => isEmptyEventTypePage(c, eventType)))
          .map(([slug]) => slug),
        small: isSmallRegion(liveVenues.length),
        lean: LEAN_INDEX,
        blogIndexIndexable: hasOwnBlogPosts(region.slug),
      }),
    );

    // Venue pages are noindex under the lean policy (lib/index-policy.ts), so they are not listed.
    for (const v of leanNoindex("venue") ? [] : liveVenues) {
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

  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 0.9 }, ...entries];
}
