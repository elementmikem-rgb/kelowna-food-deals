// Duplicate venue pages that were merged: retired venue id -> the id that was kept.
// Read only when the retired venue is no longer active, so listing a pair here changes
// nothing until the duplicate is actually hidden.
export const MERGED_VENUES: Readonly<Record<number, number>> = {
  7994: 1475, // Stubborn Goat, Halifax
  8003: 2297, // Propeller Gottingen, Halifax
  4830: 1314, // Bar Bistro L'Entracte, Val-d'Or
  4826: 1315, // Le Prospecteur, Val-d'Or
  4829: 1315, // Le Prospecteur, Val-d'Or
};

export function mergedInto(venueId: number): number | null {
  return MERGED_VENUES[venueId] ?? null;
}
