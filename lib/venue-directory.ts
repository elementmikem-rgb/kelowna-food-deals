export interface DirectoryVenue {
  id: number;
  name: string;
  city: string | null;
}

export function groupVenuesByCity<T extends DirectoryVenue>(venues: T[], fallbackCity: string): { city: string; venues: T[] }[] {
  const byCity = new Map<string, T[]>();
  for (const v of venues) {
    const city = v.city?.trim() || fallbackCity;
    const list = byCity.get(city);
    if (list) list.push(v);
    else byCity.set(city, [v]);
  }
  return [...byCity.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([city, list]) => ({ city, venues: list.sort((a, b) => a.name.localeCompare(b.name)) }));
}
