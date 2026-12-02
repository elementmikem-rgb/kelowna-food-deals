import { describe, it, expect } from "vitest";
import { shouldLeadWithDayDeals, showsOnDayLedBoard, summariseDay } from "./day-focus";

type S = Parameters<typeof showsOnDayLedBoard>[0];
const s = (over: Partial<S> = {}): S => ({
  venueId: 1,
  venueName: "A",
  dayOfWeek: 1,
  isMonthly: false,
  category: "food_special",
  flashExpiresAt: null,
  boostedUntil: null,
  venueFeaturedUntil: null,
  ...over,
});
const later = new Date(Date.now() + 86_400_000);
const earlier = new Date(Date.now() - 86_400_000);

describe("showsOnDayLedBoard", () => {
  it("shows that day's own deals and holds back every-day ones", () => {
    expect(showsOnDayLedBoard(s(), 1)).toBe(true);
    expect(showsOnDayLedBoard(s({ dayOfWeek: null }), 1)).toBe(false);
    expect(showsOnDayLedBoard(s({ dayOfWeek: 2 }), 1)).toBe(false);
  });

  it("never holds back a paid or flash every-day deal", () => {
    expect(showsOnDayLedBoard(s({ dayOfWeek: null, boostedUntil: later }), 1)).toBe(true);
    expect(showsOnDayLedBoard(s({ dayOfWeek: null, venueFeaturedUntil: later }), 1)).toBe(true);
    expect(showsOnDayLedBoard(s({ dayOfWeek: null, flashExpiresAt: later }), 1)).toBe(true);
    expect(showsOnDayLedBoard(s({ dayOfWeek: null, venueFeaturedUntil: earlier }), 1)).toBe(false);
  });

  it("does not show another day's deal just because it is paid", () => {
    expect(showsOnDayLedBoard(s({ dayOfWeek: 2, venueFeaturedUntil: later }), 1)).toBe(false);
  });
});

describe("shouldLeadWithDayDeals", () => {
  it("needs at least five deals of that day, so the page is never near empty", () => {
    const four = Array.from({ length: 4 }, () => s());
    expect(shouldLeadWithDayDeals([...four, s({ dayOfWeek: null }), s({ isMonthly: true })], 1)).toBe(false);
    expect(shouldLeadWithDayDeals([...four, s()], 1)).toBe(true);
  });
});

describe("summariseDay", () => {
  it("counts the day's own deals, their places and types, apart from every-day ones", () => {
    const out = summariseDay(
      [
        s({ venueId: 1, venueName: "A", category: "wing_night" }),
        s({ venueId: 2, venueName: "B" }),
        s({ venueId: 2, venueName: "B", category: "other" }),
        s({ dayOfWeek: null }),
        s({ dayOfWeek: 3 }),
        s({ isMonthly: true }),
      ],
      1,
    );
    expect(out.dayDeals).toBe(3);
    expect(out.places).toBe(2);
    expect(out.everyDay).toBe(1);
    expect(out.byCategory).toEqual([
      { category: "food_special", count: 1 },
      { category: "wing_night", count: 1 },
    ]);
    expect(out.topPlaces).toEqual([
      { venueId: 2, venueName: "B", count: 2 },
      { venueId: 1, venueName: "A", count: 1 },
    ]);
  });
});
