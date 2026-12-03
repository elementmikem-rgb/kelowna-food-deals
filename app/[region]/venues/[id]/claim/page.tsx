import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { mergedVenuePath } from "@/lib/merged-venue-path";
import type { Metadata } from "next";
import { getVenueById } from "@/lib/venues-data";
import { getCurrentRegion, getRegionById } from "@/lib/regions";
import { decideVenueRegionRouting, wasEmailedLinkTo } from "@/lib/legacy-region-link";
import { ClaimVenueForm } from "@/components/ClaimVenueForm";

// Same dynamic-rendering requirement as the venue page: per-region correctness
// depends on the request's own domain via getCurrentRegion.
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const venue = await getVenueById(Number(id));
  // A sign-up form for owners, near-identical for every venue: nothing for search to show.
  const robots = { index: false, follow: true };
  if (!venue) return { title: "Venue not found", robots };
  return { title: `Claim ${venue.name}`, robots };
}

export default async function ClaimVenuePage({ params }: PageProps) {
  const { id } = await params;
  const venueId = Number(id);
  if (!Number.isInteger(venueId)) notFound();

  const region = await getCurrentRegion();
  const venue = await getVenueById(venueId);
  if (!venue) {
    const keptPath = await mergedVenuePath(venueId);
    if (keptPath) permanentRedirect(keptPath);
    notFound();
  }
  if (venue.regionId !== region.id) {
    // Same exception as the venue page: only repair a link we emailed to this exact address.
    const routing = decideVenueRegionRouting({
      venueRegionId: venue.regionId,
      requestRegionId: region.id,
      wasEmailedThisLink: await wasEmailedLinkTo(venue.id, region.slug),
    });
    const venueRegion = routing === "redirect" ? await getRegionById(venue.regionId) : null;
    if (!venueRegion) notFound();
    redirect(`/${venueRegion.slug}/venues/${venue.id}/claim`);
  }

  return (
    <div className="flex flex-col flex-1 max-w-md mx-auto w-full px-4 py-6 gap-6">
      <div>
        <Link
          href={`/${region.slug}/venues/${venue.id}`}
          className="text-sm text-accent-dim hover:underline"
        >
          ← {venue.name}
        </Link>
      </div>

      <header className="flex flex-col gap-1">
        <h1 className="font-display text-2xl sm:text-3xl text-foreground">Claim this listing</h1>
        <p className="text-sm text-muted">
          Are you the owner or manager of {venue.name}? Claim it to edit your specials, events, and
          menu directly -- plus get <strong className="text-foreground/90">$10 in free credit</strong>{" "}
          to pin your listing to the top of the homepage or boost a specific special or event. No
          card required.
        </p>
      </header>

      {venue.claimedAt !== null ? (
        <div className="rounded-xl border border-border bg-surface p-6 text-center">
          <p className="text-sm text-muted">This venue has already been claimed.</p>
        </div>
      ) : (
        <ClaimVenueForm venueId={venue.id} venueName={venue.name} />
      )}
    </div>
  );
}
