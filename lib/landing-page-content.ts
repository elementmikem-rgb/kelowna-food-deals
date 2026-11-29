import { db, events, specials, venues } from "@/db";
import { and, eq, gt, gte, inArray, isNull, lte, or, sql } from "drizzle-orm";
import { addEventRow, addSpecialRow, emptyCounts, type LandingPageCounts } from "./landing-page-rules";

export {
  isEmptyCategoryPage,
  isEmptyEventsPage,
  isEmptyEventTypePage,
  type LandingPageCounts,
} from "./landing-page-rules";

// Category pages (/kelowna/wing-night) and event pages (/kelowna/events, /kelowna/events/trivia) exist
// for every region, but many small regions have nothing to put on them. On 2026-11-28, 259 of them
// rendered "No specials found" or "No recurring events found", and Search Console listed many such
// pages as "Crawled - currently not indexed". The count is over the whole week, not today, so a page
// with trivia on Tuesdays stays indexable. Rules live in lib/landing-page-rules.ts.

const ONE_OFF_DAYS_AHEAD = 21; // same window as getUpcomingOneOffEvents

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

// One set of queries for any number of regions (the sitemap passes all of them).
export async function getLandingPageCountsByRegion(regionIds: number[], now = new Date()): Promise<Map<number, LandingPageCounts>> {
  const out = new Map<number, LandingPageCounts>();
  for (const id of regionIds) out.set(id, emptyCounts());
  if (regionIds.length === 0) return out;

  // Same filters as getSpecialsWithVenueForDay, minus the day: the page can show any day of the week.
  const specialRows = await db
    .select({ regionId: venues.regionId, category: specials.category })
    .from(specials)
    .innerJoin(venues, eq(specials.venueId, venues.id))
    .where(
      and(
        eq(venues.active, true),
        isNull(specials.archivedAt),
        or(isNull(specials.flashExpiresAt), gt(specials.flashExpiresAt, sql`now()`)), // notExpiredFlash
        eq(specials.isMonthly, false),
        inArray(venues.regionId, regionIds)
      )
    );
  for (const r of specialRows) {
    const c = r.regionId === null ? undefined : out.get(r.regionId);
    if (c) addSpecialRow(c, r.category);
  }

  // Same filters as getRecurringEvents.
  const recurringRows = await db
    .select({ regionId: events.regionId, eventType: events.eventType })
    .from(events)
    .innerJoin(venues, eq(events.venueId, venues.id))
    .where(
      and(
        eq(venues.active, true),
        inArray(events.regionId, regionIds),
        isNull(events.archivedAt),
        gte(events.dayOfWeek, 0),
        isNull(events.specificDate)
      )
    );
  // Same filters as getUpcomingOneOffEvents. Uses UTC dates rather than each region's own timezone,
  // which can shift the window by a day at most -- harmless for an "is there anything at all" check.
  const until = new Date(now);
  until.setUTCDate(until.getUTCDate() + ONE_OFF_DAYS_AHEAD);
  // A one-off event may have no tracked venue (a winery concert); if it has one, it must be active.
  const oneOffRows = await db
    .select({ regionId: events.regionId, eventType: events.eventType })
    .from(events)
    .leftJoin(venues, eq(events.venueId, venues.id))
    .where(
      and(
        or(isNull(events.venueId), eq(venues.active, true)),
        inArray(events.regionId, regionIds),
        isNull(events.archivedAt),
        gte(events.specificDate, isoDate(now)),
        lte(events.specificDate, isoDate(until))
      )
    );
  for (const r of [...recurringRows, ...oneOffRows]) {
    const c = r.regionId === null ? undefined : out.get(r.regionId);
    if (c) addEventRow(c, r.eventType);
  }
  return out;
}

export async function getLandingPageCounts(regionId: number): Promise<LandingPageCounts> {
  return (await getLandingPageCountsByRegion([regionId])).get(regionId) ?? emptyCounts();
}
