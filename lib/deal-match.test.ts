import { describe, expect, it } from "vitest";
import { matchScore, matchSpecials, normalizeTime, type MatchableSpecial } from "./deal-match";

const deal = (title: string, extra: Partial<MatchableSpecial> = {}): MatchableSpecial => ({
  title,
  description: null,
  priceCents: 600,
  dayOfWeek: null,
  isMonthly: false,
  startTime: "15:00",
  endTime: "18:00",
  ...extra,
});
const same = (a: MatchableSpecial, b: MatchableSpecial) => matchScore(a, b) > 0;
const quoted = (q: string) => ({ notes: `evidence: "${q}"` });

describe("normalizeTime", () => {
  it("treats the database and extraction formats as one time", () => {
    expect(normalizeTime("15:00:00")).toBe(normalizeTime("15:00"));
    expect(normalizeTime(null)).toBe(null);
  });
});

describe("matchScore: the same deal worded differently", () => {
  it.each([
    ["Margherita Pizza", "Happy Hour Margherita Pizza"],
    ["Green Tea Shot (Happy Hour)", "Green Tea Shot"],
    ["Wednesday Wings", "Wings Wednesday"],
    ["Wednesday Boilermaker", "Wednesday Boiler Maker"],
    ["Amélia Platter (Saturday)", "Amelia Platter"],
    ["$7 All Draft Pints", "Draft Pints"],
    ["Moscow Mule", "Moscow Mule 1.5oz"],
    ["Bin 4 Margaritas (Happy Hour)", "Bin 4 Margarita"],
  ])("%s = %s", (a, b) => expect(same(deal(a), deal(b))).toBe(true));

  it("matches across the two time formats", () => {
    expect(same(deal("Wings", { startTime: "15:00:00", endTime: "18:00:00" }), deal("Wings"))).toBe(true);
  });
  it("matches extra title words only when both quote the same line", () => {
    const q = quoted("mr. bean 2.0 smash burger 12");
    expect(same(deal("Mr. Bean Burger", q), deal("Bin 36 Mr. Bean Burger", q))).toBe(true);
    expect(same(deal("Mr. Bean Burger"), deal("Bin 36 Mr. Bean Burger"))).toBe(false);
  });
});

describe("matchScore: different deals at the same price, day and time", () => {
  it.each([
    ["House Wine", "House Beer"],
    ["House Red Wine 6oz", "House White 6oz"],
    ["House Wine", "Highballs"],
    ["Jägermeister Shot", "Burt Reynolds Shot"],
    ["Peller Estates Pinot Grigio 6oz", "Peller Estates Shiraz 6oz"],
    ["House Wine 6oz", "House Wine 9oz"],
    ["1-Piece Fish & Chips", "2-Piece Fish & Chips"],
    ["Beer", "Craft Beer"],
    ["Draught Coors Light", "Coors Light Bottles"],
    ["Draught Beer", "Draught Cider"],
    ["Happy Hour", "Daily Special"],
  ])("%s != %s", (a, b) => expect(same(deal(a), deal(b))).toBe(false));

  it("keeps apart two drinks quoted from one line", () => {
    const q = quoted("highballs, taps and house wine 6");
    expect(same(deal("Highballs", q), deal("House Wine", q))).toBe(false);
  });
  it("keeps apart the same title with a different size, colour or discount in the description", () => {
    expect(same(deal("House Wine", { description: "red" }), deal("House Wine", { description: "white" }))).toBe(false);
    expect(same(deal("Draught", { description: "16 oz" }), deal("Draught", { description: "20 oz" }))).toBe(false);
    const off = (d: string) => deal("Wine", { priceCents: null, description: d });
    expect(same(off("$1 off"), off("$2 off"))).toBe(false);
    expect(same(off("half price"), off("25% off"))).toBe(false);
  });
  it("never matches across price, day or time", () => {
    expect(same(deal("Wings"), deal("Wings", { priceCents: 700 }))).toBe(false);
    expect(same(deal("Wings"), deal("Wings", { dayOfWeek: 2 }))).toBe(false);
    expect(same(deal("Wings"), deal("Wings", { endTime: "19:00" }))).toBe(false);
  });
});

describe("matchSpecials", () => {
  it("pairs one to one, so a second copy of a row is left over", () => {
    const rows = [deal("Wings"), deal("Happy Hour Wings"), deal("House Wine")];
    const m = matchSpecials(rows, [deal("Wings"), deal("House Beer")]);
    expect(m.size).toBe(1);
    expect(m.get(0)).toBe(rows[0]);
  });
});
