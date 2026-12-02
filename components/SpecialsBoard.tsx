"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { SpecialWithVenue } from "@/lib/data";
import { reviveSpecialWithVenueDates } from "@/lib/special-dates";
import type { SpecialCategory } from "@/db/schema";
import type { CategorySponsor } from "@/lib/sponsored-data";
import { todayDowInRegion, dowFullName, regionTodayISODate } from "@/lib/time";
import { CATEGORY_LABELS, t, type Language } from "@/lib/i18n";
import { DayTabs } from "./DayTabs";
import { SpecialVenueGroup } from "./SpecialVenueGroup";
import { groupByVenue } from "@/lib/group-by-venue";
import { isPromotionActive } from "@/lib/promotion";
import { sortByDistance, formatDistance, type Point } from "@/lib/nearest";
import { ViewToggle } from "./ViewToggle";
import { QuickFilters, type ActiveFilter } from "./QuickFilters";
import { FilterSheet } from "./FilterSheet";
import { filterText, type WhenMode } from "@/lib/board-filters";
import { tagSpecial, isLateNight, UNDER_10_CENTS, SPECIAL_TAGS, TAG_LABELS, type SpecialTag } from "@/lib/special-tags";
import { liveStatus, nowMinutesInRegion, statusRank } from "@/lib/live-status";
import { shouldLeadWithDayDeals, showsOnDayLedBoard } from "@/lib/day-focus";

// Leaflet reads `window`/`document` at module load, so it can never run during
// Next.js's server render -- ssr:false defers loading the whole map bundle
// (and Leaflet itself) to the browser, after this component has already
// mounted with the list view. A loading fallback keeps the toggle from
// flashing empty space while that chunk downloads.
const MapView = dynamic(() => import("./MapView").then((m) => m.MapView), {
  ssr: false,
  loading: () => <p className="text-muted-2 text-sm py-8 text-center">Loading map…</p>,
});

// "Starting soon" means within the next two hours.
const SOON_WITHIN_MIN = 120;

function timeToMinutes(time: string | null): number {
  if (!time) return Number.MAX_SAFE_INTEGER; // no start time sorts last within its day
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// Deterministic per-(day, venue) pseudo-random value in [0, 1) -- same venue
// gets the same value all day (no flicker on refresh), a different value
// tomorrow (no venue permanently owns a position). Replaces "earliest special
// start time" as the tiebreaker among unpaid, unboosted venues: that old
// tiebreaker never changes for a given venue, so a venue with an 11am special
// ranked above one starting at 3pm every single day forever -- a real, free,
// permanent advantage that undercut the whole point of paying for Featured.
function dailyRandom(venueId: number, dateStr: string): number {
  const str = `${dateStr}:${venueId}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return (hash >>> 0) / 0xffffffff;
}

export function SpecialsBoard({
  specials,
  categorySponsors = [],
  timezone,
  regionSlug,
  lang = "en",
  initialDay,
  initialCategory,
  initialCity,
  initialTag,
  regionLat = null,
  regionLng = null,
  accessibleVenueIds = [],
  leadWithDayDeals = false,
}: {
  specials: SpecialWithVenue[];
  categorySponsors?: CategorySponsor[];
  timezone: string;
  regionSlug: string;
  lang?: Language;
  // Locks the board to a specific day (0=Sun..6=Sat) instead of defaulting to
  // "today" -- used by the /[region]/[day] SEO landing pages (e.g. /kelowna/
  // saturday) so the day that page is about is what's server-rendered in the
  // initial HTML for crawlers, not whatever day it happens to be when Google
  // fetches it. Home page rendering (no initialDay) is unchanged.
  initialDay?: number;
  // Same idea as initialDay, for the /[region]/[slug] category SEO landing
  // pages (e.g. /kelowna/wing-night). Unlike initialDay this has no "today"
  // to drift from, so it just seeds the filter -- the visitor can still
  // switch categories freely from there.
  initialCategory?: SpecialCategory;
  // Seeds the "area" chip for a town landing page (/kelowna/west-kelowna) so the town's own
  // specials are what's server-rendered; the visitor can still widen it to all areas.
  initialCity?: string;
  // Seeds the "what" chip for the beer / wine / cocktail landing pages (/kelowna/beer-specials).
  initialTag?: SpecialTag;
  // Map view's initial center -- the region's own lat/lng, not derived from
  // venue pins, so the map is centered sensibly even before/without any pins
  // in view (e.g. a filter that matches zero venues in one corner of town).
  regionLat?: number | null;
  regionLng?: number | null;
  // Venues with a visitor-confirmed accessibility note (lib/accessibility.ts); drives the "Access" filter.
  accessibleVenueIds?: number[];
  // Weekday pages in large regions: open on the chosen day's own deals, with a button to add the
  // every-day ones (lib/day-focus.ts).
  leadWithDayDeals?: boolean;
}) {
  const tr = t(lang);
  // The page is served from an ISR cache that can be an evening old, so the day baked
  // into the HTML is routinely yesterday. Render the baked value first (no hydration
  // mismatch), then correct it on mount and whenever the tab is refocused, so a tab
  // left open overnight rolls itself over to the right day.
  const initialToday = useMemo(() => todayDowInRegion(timezone), [timezone]);
  const [today, setToday] = useState(initialToday);
  const serverLoadedDay = initialDay ?? initialToday;
  const [selectedDay, setSelectedDay] = useState(serverLoadedDay);
  const [selectedCategory, setSelectedCategory] = useState<SpecialCategory | "all">(
    initialCategory ?? "all"
  );
  const [selectedCity, setSelectedCity] = useState<string | "all">(initialCity ?? "all");
  const [venueQuery, setVenueQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<SpecialTag | "all">(initialTag ?? "all");
  const [when, setWhen] = useState<WhenMode>("any");
  const [under10, setUnder10] = useState(false);
  const [late, setLate] = useState(false);
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const accessibleSet = useMemo(() => new Set(accessibleVenueIds), [accessibleVenueIds]);
  const [sheetOpen, setSheetOpen] = useState(false);
  // The browser's reading of the region's clock, in minutes. Null on the server and on first paint so the
  // cached HTML never claims something is on now; it is filled in on mount and kept fresh every minute.
  const [nowMin, setNowMin] = useState<number | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  // "Sort by nearest": the visitor's position lives only in this component's memory -- it is never
  // sent to the server or stored. Closest-first is requested on load; if location is unavailable the daily-rotation order is used.
  const [userPos, setUserPos] = useState<Point | null>(null);
  const [sortNearest, setSortNearest] = useState(false);
  const [geoState, setGeoState] = useState<"idle" | "locating" | "denied" | "unavailable">("idle");

  // Ask the browser for the visitor's position. `auto` is the on-load attempt: if it fails (denied,
  // no GPS, timeout) we quietly stay on the daily mix instead of showing an error they never asked for.
  function locate(auto: boolean, retriesLeft = auto ? 1 : 0) {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      if (!auto) setGeoState("unavailable");
      return;
    }
    setGeoState("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSortNearest(true);
        setGeoState("idle");
      },
      (err) => {
        // Someone who already allowed location can still hit a slow first GPS fix (timeout or
        // temporarily unavailable). Try once more before giving up; a real "denied" never retries.
        if (err.code !== 1 && retriesLeft > 0) {
          locate(auto, retriesLeft - 1);
          return;
        }
        setGeoState(auto ? "idle" : err.code === 1 ? "denied" : "unavailable");
      },
      { enableHighAccuracy: false, timeout: auto ? 20_000 : 10_000, maximumAge: 5 * 60_000 }
    );
  }

  function handleSortNearest() {
    if (sortNearest) {
      setSortNearest(false);
      return;
    }
    if (userPos) {
      setSortNearest(true);
      return;
    }
    locate(false);
  }

  // Closest-first is the default: ask for location once on load.
  useEffect(() => {
    locate(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // A fixed initialDay counts as a deliberate pick from the start -- otherwise the
  // today-sync effect below would immediately snap a /kelowna/saturday visitor's
  // view back to whatever day it actually is, defeating the point of the page.
  const dayPickedByUser = useRef(initialDay !== undefined);

  // The server only ever hydrates this page with ONE day's specials (see
  // lib/data.ts's getSpecialsWithVenueForDay) -- shipping all 7 days' worth
  // unconditionally was the entire reason the page was 1.5MB, 80% of it a single
  // inline script re-serializing data for React hydration that almost never got
  // looked at (visitors only ever see one day by default). Picking a different day
  // fetches it here instead, and both the newly-fetched set and anything fetched
  // earlier this session stay cached in extraSpecialsByDay so flipping back to an
  // already-seen day is instant, no re-fetch.
  const [extraSpecialsByDay, setExtraSpecialsByDay] = useState<Map<number, SpecialWithVenue[]>>(
    new Map()
  );
  const [loadingDay, setLoadingDay] = useState<number | null>(null);
  const loadedDaysRef = useRef<Set<number>>(new Set([serverLoadedDay]));

  const allSpecials = useMemo(() => {
    if (extraSpecialsByDay.size === 0) return specials;
    const byId = new Map(specials.map((s) => [s.id, s]));
    for (const daySpecials of extraSpecialsByDay.values()) {
      for (const s of daySpecials) byId.set(s.id, s);
    }
    return Array.from(byId.values());
  }, [specials, extraSpecialsByDay]);

  // Derived from this region's own specials rather than a hardcoded list --
  // a static city list would be wrong for every region but the one it was
  // written for.
  const cities = useMemo(
    () =>
      Array.from(new Set(allSpecials.map((s) => s.venueCity).filter((c): c is string => !!c))).sort(),
    [allSpecials]
  );

  useEffect(() => {
    function syncToday() {
      const actual = todayDowInRegion(timezone);
      setToday(actual);
      // Only follow the clock while the visitor is still on the default view --
      // yanking them off a day they deliberately picked would be worse than stale.
      if (!dayPickedByUser.current) setSelectedDay(actual);
    }
    syncToday();
    document.addEventListener("visibilitychange", syncToday);
    return () => document.removeEventListener("visibilitychange", syncToday);
  }, [timezone]);

  useEffect(() => {
    const tick = () => setNowMin(nowMinutesInRegion(timezone));
    tick();
    const id = setInterval(tick, 60_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [timezone]);

  function handleSelectDay(day: number) {
    dayPickedByUser.current = true;
    setSelectedDay(day);
    if (loadedDaysRef.current.has(day)) return;
    loadedDaysRef.current.add(day);
    setLoadingDay(day);
    fetch(`/api/specials/by-day?region=${regionSlug}&day=${day}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("fetch failed"))))
      .then((data: { specials: Record<string, unknown>[] }) => {
        setExtraSpecialsByDay((prev) =>
          new Map(prev).set(day, reviveSpecialWithVenueDates(data.specials))
        );
      })
      .catch(() => {
        // Leave the day marked as loaded-attempted rather than retrying forever on
        // every render -- worst case that day's board is missing a few items not
        // already covered by the "every day" rows already in hand, not empty.
      })
      .finally(() => setLoadingDay((d) => (d === day ? null : d)));
  }

  const normalizedQuery = venueQuery.trim().toLowerCase();

  // Time claims only make sense for today, and only once the browser has read the clock.
  const timed = nowMin !== null && selectedDay === today;
  const clock = timed ? nowMin : null;

  // Tags are derived here from each special's own words (lib/special-tags.ts), so nothing is stored and
  // every row, old or new, is covered the same way.
  const tagsById = useMemo(() => {
    const m = new Map<number, SpecialTag[]>();
    for (const sp of allSpecials) m.set(sp.id, tagSpecial(sp));
    return m;
  }, [allSpecials]);

  const [showEveryDay, setShowEveryDay] = useState(false);
  // A day with only a handful of its own deals shows everything, as other pages do. So does a search:
  // a venue with only every-day deals must still be findable.
  const searching = venueQuery.trim() !== "";
  const dayLed = useMemo(() => leadWithDayDeals && shouldLeadWithDayDeals(allSpecials, selectedDay), [leadWithDayDeals, allSpecials, selectedDay]);
  const onSelectedDay = useMemo(
    () => (sp: SpecialWithVenue) =>
      dayLed && !showEveryDay && !searching ? showsOnDayLedBoard(sp, selectedDay) : sp.dayOfWeek === null || sp.dayOfWeek === selectedDay,
    [dayLed, showEveryDay, searching, selectedDay]
  );
  const everyDayCount = useMemo(() => allSpecials.filter((sp) => !sp.isMonthly && sp.dayOfWeek === null).length, [allSpecials]);

  // What is on the chosen day, before the what/when chips narrow it: drives which chips are worth showing.
  const dayPool = useMemo(
    () =>
      allSpecials.filter(
        (sp) => !sp.isMonthly && onSelectedDay(sp) && (selectedCity === "all" || sp.venueCity === selectedCity)
      ),
    [allSpecials, onSelectedDay, selectedCity]
  );
  const chipCounts = useMemo(() => {
    const tags = Object.fromEntries(SPECIAL_TAGS.map((t) => [t, 0])) as Record<SpecialTag, number>;
    // On now / Starting soon count places, not specials: "12 places on now" is what a visitor can act on.
    const nowVenues = new Set<number>();
    const soonVenues = new Set<number>();
    let cheap = 0;
    let lateCount = 0;
    for (const sp of dayPool) {
      for (const t of tagsById.get(sp.id) ?? []) tags[t]++;
      if (clock !== null) {
        const st = liveStatus(sp.startTime, sp.endTime, clock);
        if (st.kind === "live") nowVenues.add(sp.venueId);
        else if (st.kind === "soon" && st.inMin <= SOON_WITHIN_MIN) soonVenues.add(sp.venueId);
      }
      if (sp.priceCents !== null && sp.priceCents <= UNDER_10_CENTS) cheap++;
      if (isLateNight(sp.startTime, sp.endTime)) lateCount++;
    }
    return { tags, now: nowVenues.size, soon: soonVenues.size, under10: cheap, late: lateCount };
  }, [dayPool, tagsById, clock]);

  const filtered = useMemo(() => {
    return allSpecials
      .filter((s) => !s.isMonthly)
      .filter(onSelectedDay)
      .filter((s) => selectedCategory === "all" || s.category === selectedCategory)
      .filter((s) => selectedTag === "all" || (tagsById.get(s.id) ?? []).includes(selectedTag))
      .filter((s) => !under10 || (s.priceCents !== null && s.priceCents <= UNDER_10_CENTS))
      .filter((s) => !late || isLateNight(s.startTime, s.endTime))
      .filter((s) => !accessibleOnly || (s.venueId !== null && accessibleSet.has(s.venueId)))
      .filter((s) => {
        if (when === "any" || clock === null) return true;
        const st = liveStatus(s.startTime, s.endTime, clock);
        return when === "now" ? st.kind === "live" : st.kind === "soon" && st.inMin <= SOON_WITHIN_MIN;
      })
      .filter((s) => selectedCity === "all" || s.venueCity === selectedCity)
      // Name OR town, so typing a sub-region ("West Kelowna", "Lake Country") finds its venues.
      .filter(
        (s) =>
          !normalizedQuery ||
          s.venueName.toLowerCase().includes(normalizedQuery) ||
          (s.venueCity ?? "").toLowerCase().includes(normalizedQuery)
      )
      .sort((a, b) => {
        // A paid seasonal boost outranks everything else while it's active.
        const boostDiff =
          Number(isPromotionActive(b.boostedUntil)) - Number(isPromotionActive(a.boostedUntil));
        if (boostDiff !== 0) return boostDiff;

        const freshnessDiff =
          b.lastVerifiedAt.getTime() - a.lastVerifiedAt.getTime();
        // group by "fresh enough" bucket first (within 14 days) so a slightly
        // older-but-still-fresh entry doesn't get buried by seconds-level diffs,
        // then order by start time within that.
        const aBucket = Math.floor(
          (Date.now() - a.lastVerifiedAt.getTime()) / (1000 * 60 * 60 * 24 * 14)
        );
        const bBucket = Math.floor(
          (Date.now() - b.lastVerifiedAt.getTime()) / (1000 * 60 * 60 * 24 * 14)
        );
        if (aBucket !== bBucket) return aBucket - bBucket;
        const timeDiff = timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
        if (timeDiff !== 0) return timeDiff;
        return freshnessDiff;
      });
  }, [allSpecials, onSelectedDay, selectedCategory, selectedTag, under10, late, accessibleOnly, accessibleSet, when, clock, tagsById, selectedCity, normalizedQuery]);

  const grouped = useMemo(() => {
    const groups = groupByVenue(filtered);
    const today = regionTodayISODate(timezone);
    // Flash deals jump ahead of even paid Featured -- unlike Featured/Boost, this
    // is unpaid, but a flash special is self-limiting (expires in minutes/hours by
    // design, see db/schema.ts's flashExpiresAt), so it never becomes a standing
    // free alternative to paying for placement, just a brief, genuinely more
    // urgent thing while it's live. Then paid Featured (guaranteed placement, in
    // its existing order), then paid Boost, then everyone else shuffled by a
    // stable daily random value so no unpaid venue can count on a permanent
    // position (see dailyRandom's comment for why this replaced start-time
    // ordering).
    const flash = groups.filter((g) => g.items.some((s) => s.flashExpiresAt !== null));
    const notFlash = groups.filter((g) => !g.items.some((s) => s.flashExpiresAt !== null));
    const featured = notFlash.filter((g) => isPromotionActive(g.items[0]?.venueFeaturedUntil ?? null));
    const notFeatured = notFlash.filter((g) => !isPromotionActive(g.items[0]?.venueFeaturedUntil ?? null));
    const boosted = notFeatured.filter((g) => g.items.some((s) => isPromotionActive(s.boostedUntil)));
    const plain = notFeatured
      .filter((g) => !g.items.some((s) => isPromotionActive(s.boostedUntil)))
      .slice()
      .sort((a, b) => dailyRandom(a.venueId ?? 0, today) - dailyRandom(b.venueId ?? 0, today));
    // Distance only counts for venues with a real geocoded address -- the region-center stand-in
    // (venueApproxCoords) is skipped so we never show a made-up distance.
    const pointOf = (g: (typeof groups)[number]): Point | null => {
      const first = g.items[0];
      if (!first || first.venueApproxCoords || first.venueLat == null || first.venueLng == null) return null;
      return { lat: first.venueLat, lng: first.venueLng };
    };
    const distances = new Map<string, number>();
    let plainOrdered = plain;
    if (userPos && sortNearest) {
      const sorted = sortByDistance(plain, pointOf, userPos);
      plainOrdered = sorted.map((x) => x.item);
      for (const x of sorted) if (x.distanceKm !== null) distances.set(x.item.key, x.distanceKm);
      // Paid and flash groups keep their position but still show how far they are.
      for (const g of [...flash, ...featured, ...boosted]) {
        const p = pointOf(g);
        if (p) distances.set(g.key, sortByDistance([g], () => p, userPos)[0].distanceKm ?? 0);
      }
    }
    // With the clock known, places with something on now come first, then ones coming up or untimed, then
    // ones that have finished. The sort is stable, so the nearest / daily-mix order holds inside each band.
    const rankOf = (g: (typeof groups)[number]) =>
      clock === null ? 1 : statusRank(g.items.map((sp) => liveStatus(sp.startTime, sp.endTime, clock)));
    if (clock !== null) plainOrdered = plainOrdered.slice().sort((a, b) => rankOf(a) - rankOf(b));
    const all = [...flash, ...featured, ...boosted, ...plainOrdered];
    const onNowPlaces = clock === null ? 0 : all.filter((g) => rankOf(g) === 0).length;
    return { flash, featured, boosted, plain: plainOrdered, distances, all, onNowPlaces };
  }, [filtered, userPos, sortNearest, clock]);

  // Filters that are on but have no chip of their own in the quick row appear as removable tags.
  const FT = filterText(lang);
  const TL = TAG_LABELS[lang === "fr" ? "fr" : "en"];
  const extras: ActiveFilter[] = [];
  if (selectedTag !== "all" && selectedTag !== "food" && selectedTag !== "drink")
    extras.push({ key: "tag", label: TL[selectedTag], onClear: () => setSelectedTag("all") });
  if (late) extras.push({ key: "late", label: FT.late, onClear: () => setLate(false) });
  if (accessibleOnly) extras.push({ key: "access", label: FT.accessible, onClear: () => setAccessibleOnly(false) });
  if (selectedCategory !== "all")
    extras.push({ key: "cat", label: CATEGORY_LABELS[lang][selectedCategory], onClear: () => setSelectedCategory("all") });
  if (selectedCity !== "all") extras.push({ key: "city", label: selectedCity, onClear: () => setSelectedCity("all") });
  const activeCount =
    extras.length + (when !== "any" ? 1 : 0) + (under10 ? 1 : 0) + (selectedTag === "food" || selectedTag === "drink" ? 1 : 0);
  function clearAll() {
    setSelectedTag("all");
    setWhen("any");
    setUnder10(false);
    setLate(false);
    setAccessibleOnly(false);
    setSelectedCategory("all");
    setSelectedCity("all");
  }

  const activeSponsor =
    selectedCategory !== "all" ? categorySponsors.find((s) => s.category === selectedCategory) : undefined;

  return (
    <div className="flex flex-col gap-4">
      <DayTabs selected={selectedDay} today={today} onSelect={handleSelectDay} lang={lang} />

      <div className="relative">
        <input
          type="text"
          value={venueQuery}
          onChange={(e) => setVenueQuery(e.target.value)}
          placeholder={tr.filters.searchPlaceholder}
          aria-label={tr.filters.searchAriaLabel}
          className="w-full sm:w-64 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent"
        />
        {venueQuery && (
          <button
            type="button"
            onClick={() => setVenueQuery("")}
            aria-label={tr.filters.clearSearchAriaLabel}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground text-sm"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={handleSortNearest}
          disabled={geoState === "locating"}
          aria-pressed={sortNearest}
          className={`self-start rounded-full border px-4 py-1.5 text-sm transition-colors ${
            sortNearest ? "border-accent bg-accent/10 text-foreground" : "border-border bg-surface text-muted hover:text-foreground"
          }`}
        >
          {geoState === "locating" ? tr.filters.locating : sortNearest ? tr.filters.sortDailyMix : tr.filters.sortNearest}
        </button>
        {geoState === "denied" && <p className="text-xs text-muted-2">{tr.filters.locationDenied}</p>}
        {geoState === "unavailable" && <p className="text-xs text-muted-2">{tr.filters.locationUnavailable}</p>}
      </div>

      <div className="flex flex-col gap-3">
        <QuickFilters
          lang={lang}
          timed={timed}
          counts={chipCounts}
          when={when}
          onWhen={setWhen}
          tag={selectedTag}
          onTag={setSelectedTag}
          under10={under10}
          onUnder10={setUnder10}
          activeCount={activeCount}
          extras={extras}
          onOpenSheet={() => setSheetOpen(true)}
          onClearAll={clearAll}
        />
      </div>

      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        lang={lang}
        regionSlug={regionSlug}
        timed={timed}
        counts={chipCounts}
        when={when}
        onWhen={setWhen}
        under10={under10}
        onUnder10={setUnder10}
        late={late}
        onLate={setLate}
        accessible={accessibleOnly}
        onAccessible={setAccessibleOnly}
        showAccessible={accessibleVenueIds.length > 0}
        tag={selectedTag}
        onTag={setSelectedTag}
        category={selectedCategory}
        onCategory={setSelectedCategory}
        cities={cities}
        city={selectedCity}
        onCity={setSelectedCity}
        placeCount={grouped.all.length}
        onClearAll={clearAll}
      />

      {activeSponsor && (
        <div className="-mt-1 flex flex-wrap items-center gap-2 rounded-xl border border-accent/30 bg-accent-soft/15 px-4 py-2.5">
          <span className="shrink-0 rounded-full border border-accent/50 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-dim">
            {t(lang).card.sponsoredBadge}
          </span>
          <p className="text-sm text-foreground/90">
            {CATEGORY_LABELS[lang][activeSponsor.category]} {t(lang).card.presentedBy}{" "}
            {activeSponsor.sponsorUrl ? (
              <a
                href={activeSponsor.sponsorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent-dim underline"
              >
                {activeSponsor.sponsorName}
              </a>
            ) : (
              <span className="font-semibold text-foreground">{activeSponsor.sponsorName}</span>
            )}
          </p>
        </div>
      )}

      <p className="text-sm text-muted flex items-center justify-between gap-3 flex-wrap">
        <span>
          {dowFullName(selectedDay, lang)}
          {selectedDay === today ? tr.card.todaySuffix : ""}
          {loadingDay === selectedDay
            ? " · loading…"
            : ` · ${filtered.length} special${filtered.length === 1 ? "" : "s"} at ${grouped.all.length} place${grouped.all.length === 1 ? "" : "s"}`}
          {selectedCity !== "all" ? ` in ${selectedCity}` : ""}
          {timed && grouped.onNowPlaces > 0 ? ` · ${grouped.onNowPlaces} on now` : ""}
        </span>
        {/* A condensed nudge here so the tip jar isn't only reachable by
            scrolling past the entire feed -- the full ask still lives at
            the bottom for anyone who reads that far. */}
        <a href="#tip-jar" className="text-xs text-accent-dim hover:underline shrink-0">
          {tr.tip.nudge}
        </a>
      </p>

      {dayLed && !searching && everyDayCount > 0 && loadingDay !== selectedDay && (
        <button
          type="button"
          onClick={() => setShowEveryDay((v) => !v)}
          aria-pressed={showEveryDay}
          className="self-start rounded-full border border-accent bg-accent/10 px-4 py-1.5 text-sm text-foreground"
        >
          {lang === "fr"
            ? showEveryDay
              ? "Masquer les offres de tous les jours"
              : `Afficher aussi les offres de tous les jours (${everyDayCount})`
            : showEveryDay
              ? "Hide every-day deals"
              : `Show every-day deals too (${everyDayCount})`}
        </button>
      )}

      {/* List/Map toggle -- defaults to List (unchanged existing behaviour) so
          nothing about the page visitors already use changes unless they opt in. */}
      <ViewToggle view={view} onChange={setView} lang={lang} />

      {view === "map" && (
        <MapView
          specials={filtered}
          regionSlug={regionSlug}
          lang={lang}
          regionLat={regionLat}
          regionLng={regionLng}
          selectedDay={selectedDay}
          selectedCategory={selectedCategory}
          allowedLayers={["specials"]}
        />
      )}

      {/* While the just-picked day's data is still in flight, the grid below would
          otherwise render against allSpecials' partial state for that day (every-day
          rows only, the day-specific ones not in hand yet) -- a flash of an
          incomplete-looking board for a moment, then the rest popping in once the
          fetch resolves. A plain loading state reads better than that. */}
      {view === "list" && loadingDay === selectedDay ? (
        <p className="text-muted-2 text-sm py-8 text-center">Loading…</p>
      ) : view === "list" && (grouped.all.length === 0 ? (
        <p className="text-muted-2 text-sm py-8 text-center">
          {normalizedQuery
            ? tr.emptyState.noSpecialsSearch(venueQuery.trim())
            : tr.emptyState.noSpecials}
        </p>
      ) : (
        <>
          {grouped.flash.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-danger">
                Flash deals -- happening now
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
                {grouped.flash.map((g) => (
                  <SpecialVenueGroup
                    key={g.key}
                    venueId={g.venueId!}
                    venueName={g.venueName}
                    specials={g.items}
                    regionSlug={regionSlug}
                    lang={lang}
                    nowMin={clock}
                    distanceLabel={grouped.distances.has(g.key) ? formatDistance(grouped.distances.get(g.key)!, lang) : undefined}
                  />
                ))}
              </div>
            </section>
          )}

          {grouped.featured.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                ⭐ Featured
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
                {grouped.featured.map((g) => (
                  <SpecialVenueGroup
                    key={g.key}
                    venueId={g.venueId!}
                    venueName={g.venueName}
                    specials={g.items}
                    regionSlug={regionSlug}
                    lang={lang}
                    nowMin={clock}
                    distanceLabel={grouped.distances.has(g.key) ? formatDistance(grouped.distances.get(g.key)!, lang) : undefined}
                  />
                ))}
              </div>
            </section>
          )}

          {grouped.boosted.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-2">
                Trending today
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
                {grouped.boosted.map((g) => (
                  <SpecialVenueGroup
                    key={g.key}
                    venueId={g.venueId!}
                    venueName={g.venueName}
                    specials={g.items}
                    regionSlug={regionSlug}
                    lang={lang}
                    nowMin={clock}
                    distanceLabel={grouped.distances.has(g.key) ? formatDistance(grouped.distances.get(g.key)!, lang) : undefined}
                  />
                ))}
              </div>
            </section>
          )}

          {grouped.plain.length > 0 && (
            <section className="flex flex-col gap-3">
              {(grouped.flash.length > 0 || grouped.featured.length > 0 || grouped.boosted.length > 0) && (
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-2">
                  All specials
                </h2>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
                {grouped.plain.map((g) => (
                  <SpecialVenueGroup
                    key={g.key}
                    venueId={g.venueId!}
                    venueName={g.venueName}
                    specials={g.items}
                    regionSlug={regionSlug}
                    lang={lang}
                    nowMin={clock}
                    distanceLabel={grouped.distances.has(g.key) ? formatDistance(grouped.distances.get(g.key)!, lang) : undefined}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      ))}
    </div>
  );
}
