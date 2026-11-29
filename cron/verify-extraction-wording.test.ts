import { describe, expect, it } from "vitest";
import { verifyExtraction } from "./extract";

// Quotes taken from the 2026-11-23..28 cron logs, where each of these was dropped although the
// page really did advertise the deal. A deal with no price is kept only when its quote carries
// deal wording; "happy hour" itself was not counted as deal wording.

function special(overrides: Record<string, unknown>) {
  return {
    title: "Happy Hour",
    description: null,
    price_cents: null,
    days_of_week: [],
    is_monthly: false,
    start_time: "14:00",
    end_time: "17:00",
    category: "happy_hour",
    confidence: 0.9,
    extraction_notes: null,
    evidence_quote: "",
    ...overrides,
  };
}

function kept(page: string, overrides: Record<string, unknown>): number {
  const haystack = page.replace(/\s+/g, " ").trim().toLowerCase();
  const quote = (overrides.evidence_quote as string | undefined) ?? haystack;
  return verifyExtraction({ specials: [special({ ...overrides, evidence_quote: quote })], events: [], menu_items: [] }, haystack)
    .specials.length;
}

describe("verifyExtraction: happy hour wording counts as a deal", () => {
  it("keeps Moxies' 'Hali Hour 2 to 5 pm, 9 pm to close' (Moxies Red Deer, 2026-11-25)", () => {
    expect(kept("Hali Hour 2 to 5 pm · 9 pm to close", { title: "Hali Hour" })).toBe(1);
  });

  it("keeps a plain 'Happy Hour 2pm-5pm' with no price", () => {
    expect(kept("Happy Hour (2pm-5pm) daily", {})).toBe(1);
  });

  it("keeps 'happy-hour' and 'happy hours' spellings", () => {
    expect(kept("Join us for happy-hours every weekday 3-6", {})).toBe(1);
  });

  it("keeps power hour, social hour and aperitivo hour", () => {
    expect(kept("Power Hour 8 to 9 pm", { title: "Power Hour" })).toBe(1);
    expect(kept("Social Hour 4-6pm", { title: "Social Hour" })).toBe(1);
    expect(kept("Aperitivo Hour 3 to 5", { title: "Aperitivo Hour" })).toBe(1);
  });

  it("keeps Quebec's 5 a 7 and 3@7 wording", () => {
    expect(kept("3@7 du brasseur tous les jours", { title: "3@7 du brasseur" })).toBe(1);
    expect(kept("Notre 5 à 7 du jeudi", { title: "5 à 7" })).toBe(1);
    expect(kept("Heure joyeuse de 15 h à 18 h", { title: "Heure joyeuse" })).toBe(1);
  });

  it("still drops a no-price item with no deal wording at all", () => {
    expect(kept("Garlic parmesan knots", { title: "Garlic Parmesan Knots", category: "food" })).toBe(0);
    expect(kept("Brunch 10 à 2 le dimanche", { title: "Brunch", category: "food" })).toBe(0);
    expect(kept("Salle privée pour 3 à 5 personnes", { title: "Salle privée", category: "food" })).toBe(0);
    expect(kept("Forfait de 2 à 7 jours", { title: "Forfait", category: "food" })).toBe(0);
  });
});

describe("verifyExtraction: prices written in cents", () => {
  it("keeps '69 cent wings' saved at 69 cents (2026-11 logs)", () => {
    expect(kept("69 cent wings all day!", { title: "69 Cent Wings", price_cents: 69, category: "wing_night" })).toBe(1);
  });

  it("keeps 75¢ and 50 cents forms", () => {
    expect(kept("75¢ wings Wednesday", { title: "Wings", price_cents: 75, category: "wing_night" })).toBe(1);
    expect(kept("wings 50 cents each", { title: "Wings", price_cents: 50, category: "wing_night" })).toBe(1);
  });

  it("does not let a cents figure stand in for a different price", () => {
    expect(kept("69 cent wings all day!", { title: "Wings", price_cents: 690, category: "wing_night" })).toBe(0);
    expect(kept("169 cents", { title: "Wings", price_cents: 69, category: "wing_night" })).toBe(0);
  });

  it("still drops a price that is not in the quote at all", () => {
    expect(
      kept("pasta dishes | choose from 1 of 5 delicious options", { title: "Pasta Dishes", price_cents: 1299, category: "food" })
    ).toBe(0);
  });
});
