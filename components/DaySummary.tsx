import type { SpecialWithVenue } from "@/lib/data";
import { summariseDay } from "@/lib/day-focus";
import { CATEGORY_LABELS, type Language } from "@/lib/i18n";
import { dowFullName } from "@/lib/time";

// A short server-rendered account of what is particular to this weekday, computed from the listings.
export function DaySummary({
  specials,
  day,
  areaName,
  regionSlug,
  lang,
}: {
  specials: SpecialWithVenue[];
  day: number;
  areaName: string;
  regionSlug: string;
  lang: Language;
}) {
  const fr = lang === "fr";
  const sum = summariseDay(specials, day);
  const name = fr ? dowFullName(day, lang).toLowerCase() : dowFullName(day, lang);
  const intro = fr
    ? `${areaName} : ${sum.dayDeals} offres propres au ${name}, dans ${sum.places} ${sum.places === 1 ? "établissement" : "établissements"}.`
    : `${sum.dayDeals} deals at ${sum.places} ${sum.places === 1 ? "place" : "places"} in ${areaName} are listed for ${name}s in particular.`;
  const everyDay =
    sum.everyDay === 0
      ? ""
      : fr
        ? ` S'ajoutent les offres de tous les jours (${sum.everyDay}).`
        : ` Every-day deals (${sum.everyDay}) come on top of these.`;
  const types = sum.byCategory.map((c) => `${CATEGORY_LABELS[lang][c.category]} (${c.count})`).join(", ");

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted flex flex-col gap-2">
      <p>{intro + everyDay}</p>
      {types && (
        <p>
          {fr ? "Par type : " : "By type: "}
          {types}
        </p>
      )}
      <p className="flex flex-wrap gap-x-2 gap-y-1">
        <span>{fr ? `Le plus d'offres le ${name} :` : `Most ${name} deals:`}</span>
        {sum.topPlaces.map((p) => (
          <a key={p.venueId} href={`/${regionSlug}/venues/${p.venueId}`} className="text-accent-dim underline">
            {p.venueName} ({p.count})
          </a>
        ))}
      </p>
    </section>
  );
}
