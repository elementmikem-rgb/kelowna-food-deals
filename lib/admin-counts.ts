import { db, submissions, venueClaimRequests, inboundEmails, venues, bookings } from "@/db";
import { and, count, eq, isNull } from "drizzle-orm";
import { getFlaggedSpecials, getFlaggedEvents } from "./flagged-data";
import { getRecentlyFailingVenues, splitFailingVenues } from "./scrape-health";
import { regionScopeCondition } from "./admin-region";

// Cheap, count-only queries for the admin nav badges -- deliberately not reusing
// getInboxThreads()/the submissions page's full row query, which both join and
// shape far more data than a badge needs.
export async function getAdminNavCounts(regionIds: number[] | "all"): Promise<{
  pendingSubmissions: number;
  pendingClaims: number;
  unreadInbox: number;
  flaggedCount: number;
  scrapeHealthCount: number;
  pendingBookings: number;
}> {
  const [[submissionRow], [claimRow], [inboxRow], flaggedSpecials, flaggedEvents, failingVenues, [bookingRow]] = await Promise.all([
    db
      .select({ n: count() })
      .from(submissions)
      .where(and(eq(submissions.status, "needs_review"))),
    // Same leftJoin(venues) + regionScopeCondition shape as the claims page itself,
    // so this badge can never disagree with what that queue actually shows.
    db
      .select({ n: count() })
      .from(venueClaimRequests)
      .leftJoin(venues, eq(venueClaimRequests.venueId, venues.id))
      .where(and(eq(venueClaimRequests.status, "pending"), regionScopeCondition(venues.regionId, regionIds))),
    // Same leftJoin(venues) + regionScopeCondition shape as getInboxThreads()
    // (lib/inbox-data.ts) so this badge can never disagree with what the
    // scoped inbox page itself renders.
    db
      .select({ n: count() })
      .from(inboundEmails)
      .leftJoin(venues, eq(inboundEmails.venueId, venues.id))
      .where(
        and(
          eq(inboundEmails.read, false),
          isNull(inboundEmails.archivedAt),
          regionScopeCondition(venues.regionId, regionIds)
        )
      ),
    // flaggedCount is computed from the same filtered queries the flagged queue
    // itself renders (rather than a third, separately-filtered count query) so the
    // badge can never drift from what the queue actually shows.
    getFlaggedSpecials(regionIds),
    getFlaggedEvents(regionIds),
    // Only genuine failures, not the zero-listing list -- that one is
    // expected to have noise (thin sites are normal), so it'd make the badge
    // permanently non-zero and worthless as a "something's actually wrong"
    // signal.
    getRecentlyFailingVenues(regionIds),
    // A credit-paid owner booking never touches Stripe, so nothing else in this
    // file's counts (or anywhere in the nav) ever surfaces it -- confirmed live
    // 2026-09-28: it sat in pending_approval with zero admin visibility until
    // someone happened to open /admin/sponsored. Same leftJoin(venues) +
    // regionScopeCondition shape as getPendingApprovalBookings itself.
    db
      .select({ n: count() })
      .from(bookings)
      .leftJoin(venues, eq(bookings.venueId, venues.id))
      .where(and(eq(bookings.status, "pending_approval"), regionScopeCondition(venues.regionId, regionIds))),
  ]);
  return {
    pendingSubmissions: submissionRow?.n ?? 0,
    pendingClaims: claimRow?.n ?? 0,
    unreadInbox: inboxRow?.n ?? 0,
    flaggedCount: flaggedSpecials.length + flaggedEvents.length,
    scrapeHealthCount: splitFailingVenues(failingVenues).broken.length,
    pendingBookings: bookingRow?.n ?? 0,
  };
}
