import type { SpecialCategory } from "@/db/schema";
import { isPromotionActive } from "./promotion";

// Weekday pages in large regions open on that day's own deals. Loading every-day deals as well made
// each one a near-copy of the region home page (84 to 88% shared text, 2026-12-02). The visitor adds
// the every-day deals back with one button (components/SpecialsBoard.tsx).

interface DaySpecial {
  venueId: number | null;
  venueName: string;
  dayOfWeek: number | null;
  isMonthly: boolean;
  category: SpecialCategory;
  flashExpiresAt: Date | null;
  boostedUntil: Date | null;
  venueFeaturedUntil: Date | null;
}

const MIN_DAY_DEALS = 5;

// Paid placements and flash deals are never held back.
export function showsOnDayLedBoard(s: DaySpecial, day: number): boolean {
  if (s.dayOfWeek === day) return true;
  if (s.dayOfWeek !== null) return false;
  return s.flashExpiresAt !== null || isPromotionActive(s.boostedUntil) || isPromotionActive(s.venueFeaturedUntil);
}

const ownDeals = <T extends DaySpecial>(specials: T[], day: number) => specials.filter((s) => !s.isMonthly && s.dayOfWeek === day);

export function shouldLeadWithDayDeals(specials: DaySpecial[], day: number): boolean {
  return ownDeals(specials, day).length >= MIN_DAY_DEALS;
}

export function summariseDay(specials: DaySpecial[], day: number) {
  const own = ownDeals(specials, day);
  const categories = new Map<SpecialCategory, number>();
  const places = new Map<number, { venueId: number; venueName: string; count: number }>();
  for (const s of own) {
    if (s.category !== "other") categories.set(s.category, (categories.get(s.category) ?? 0) + 1);
    if (s.venueId === null) continue;
    const p = places.get(s.venueId) ?? { venueId: s.venueId, venueName: s.venueName, count: 0 };
    p.count++;
    places.set(s.venueId, p);
  }
  return {
    dayDeals: own.length,
    places: places.size,
    everyDay: specials.filter((s) => !s.isMonthly && s.dayOfWeek === null).length,
    byCategory: [...categories]
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category)),
    topPlaces: [...places.values()].sort((a, b) => b.count - a.count || a.venueName.localeCompare(b.venueName)).slice(0, 5),
  };
}
