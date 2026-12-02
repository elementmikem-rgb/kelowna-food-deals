// A region with fewer than this many venues that have a live special or event is "small": its
// weekday and category pages are near-copies of the region home page, so they are served noindex and
// left out of the sitemap (2026-12-02, after Google dropped the site). Counted live, so a region
// near the line can move either way as venues gain or lose listings.
export const SMALL_REGION_MIN_VENUES = 20;

export function isSmallRegion(liveVenueCount: number): boolean {
  return liveVenueCount < SMALL_REGION_MIN_VENUES;
}
