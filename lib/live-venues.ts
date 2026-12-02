import { cache } from "react";
import { db, events, specials, venues } from "@/db";
import { and, eq, gte, inArray, isNull, max, or, sql } from "drizzle-orm";
import { selectSitemapVenues } from "./sitemap-venues";
import type { DirectoryVenue } from "./venue-directory";

export interface LiveVenue extends DirectoryVenue {
  regionId: number;
  lastModified: Date;
}

// Active venues with a live special or event: the one list behind the sitemap, the venue links on
// each region home page and the small-region rule. "Live" matches what the venue page itself shows
// (lib/venues-data.ts), so a venue listed here is never served noindex. A venue whose only listing
// is a past one-off event or an expired flash deal does not count. The event cutoff is today in UTC,
// which is never behind a Canadian region's date, so it can only leave a venue out for a few hours.
// Menu-only venues stay indexable but are not listed.
export async function getLiveVenuesByRegion(regionIds: number[], now = new Date()): Promise<Map<number, LiveVenue[]>> {
  const out = new Map<number, LiveVenue[]>();
  for (const id of regionIds) out.set(id, []);
  if (regionIds.length === 0) return out;
  const today = now.toISOString().slice(0, 10);

  const [venueRows, specialRows, eventRows] = await Promise.all([
    db
      .select({ id: venues.id, name: venues.name, city: venues.city, regionId: venues.regionId })
      .from(venues)
      .where(and(eq(venues.active, true), inArray(venues.regionId, regionIds))),
    db
      .select({ venueId: specials.venueId, lastVerifiedAt: max(specials.lastVerifiedAt) })
      .from(specials)
      .innerJoin(venues, eq(specials.venueId, venues.id))
      .where(
        and(
          eq(venues.active, true),
          inArray(venues.regionId, regionIds),
          isNull(specials.archivedAt),
          or(isNull(specials.flashExpiresAt), gte(specials.flashExpiresAt, sql`now()`)),
        ),
      )
      .groupBy(specials.venueId),
    db
      .select({ venueId: events.venueId, lastVerifiedAt: max(events.lastVerifiedAt) })
      .from(events)
      .innerJoin(venues, eq(events.venueId, venues.id))
      .where(
        and(
          eq(venues.active, true),
          inArray(venues.regionId, regionIds),
          isNull(events.archivedAt),
          or(isNull(events.specificDate), gte(events.specificDate, today)),
        ),
      )
      .groupBy(events.venueId),
  ]);

  const verified = (rows: { venueId: number | null; lastVerifiedAt: Date | null }[]) =>
    new Map<number, Date>(
      rows.flatMap((r) => (r.venueId !== null && r.lastVerifiedAt ? [[r.venueId, new Date(r.lastVerifiedAt)] as [number, Date]] : [])),
    );
  const modified = new Map(
    selectSitemapVenues(venueRows, verified(specialRows), verified(eventRows)).map((v) => [v.id, v.lastModified]),
  );
  for (const v of venueRows) {
    const lastModified = modified.get(v.id);
    if (lastModified && v.regionId !== null) out.get(v.regionId)?.push({ ...v, regionId: v.regionId, lastModified });
  }
  return out;
}

// Cached per request: a page and its generateMetadata both ask.
export const getLiveVenues = cache(async (regionId: number): Promise<LiveVenue[]> => {
  return (await getLiveVenuesByRegion([regionId])).get(regionId) ?? [];
});
