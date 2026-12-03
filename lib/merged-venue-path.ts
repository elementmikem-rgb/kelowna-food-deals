import { getRegionById } from "@/lib/regions";
import { getVenueById } from "@/lib/venues-data";
import { mergedInto } from "@/lib/merged-venues";

// Where a hidden duplicate's old address should send people, or null if there is nowhere.
export async function mergedVenuePath(venueId: number): Promise<string | null> {
  const keptId = mergedInto(venueId);
  if (keptId === null) return null;
  const kept = await getVenueById(keptId);
  const region = kept ? await getRegionById(kept.regionId) : null;
  return kept && region ? `/${region.slug}/venues/${kept.id}` : null;
}
