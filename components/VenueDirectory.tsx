import { groupVenuesByCity, type DirectoryVenue } from "@/lib/venue-directory";

const COPY = {
  en: { heading: (area: string, n: number) => `All ${n} places with listings in ${area}` },
  fr: { heading: (area: string, n: number) => `Les ${n} établissements affichés : ${area}` },
};

// A plain server-rendered link to every venue in the region that has something listed. The board
// above only links today's venues, so some venue pages had no link from any page. Closed by default:
// the links are in the HTML either way.
export function VenueDirectory({
  regionSlug,
  areaName,
  venues,
  lang = "en",
}: {
  regionSlug: string;
  areaName: string;
  venues: DirectoryVenue[];
  lang?: string;
}) {
  if (venues.length === 0) return null;
  const tr = lang === "fr" ? COPY.fr : COPY.en;
  return (
    <details className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
      <summary className="cursor-pointer text-foreground">{tr.heading(areaName, venues.length)}</summary>
      <div className="mt-3 flex flex-col gap-3">
        {groupVenuesByCity(venues, areaName).map((g) => (
          <div key={g.city}>
            <h3 className="font-semibold text-foreground">{g.city}</h3>
            <ul className="mt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1">
              {g.venues.map((v) => (
                <li key={v.id}>
                  <a href={`/${regionSlug}/venues/${v.id}`} className="text-accent-dim underline">
                    {v.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
