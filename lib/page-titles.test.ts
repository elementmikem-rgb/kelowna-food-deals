import { describe, it, expect } from "vitest";
import { SITE_HOME_DESCRIPTION, SITE_HOME_TITLE, areaNameFromBrand, blogIndexDescription, dayPageTitle, regionHomeTitle, venueDescription, venueTitle } from "./page-titles";

describe("areaNameFromBrand", () => {
  it("strips the English and French brand suffixes", () => {
    expect(areaNameFromBrand("Kelowna Food Deals")).toBe("Kelowna");
    expect(areaNameFromBrand("Sherwood Park Food Deals")).toBe("Sherwood Park");
    expect(areaNameFromBrand("Gaspésie Nord Bons Plans")).toBe("Gaspésie Nord");
  });

  it("leaves a brand with no known suffix untouched", () => {
    expect(areaNameFromBrand("Okanagan Eats")).toBe("Okanagan Eats");
  });
});

describe("regionHomeTitle", () => {
  it("does not repeat 'Food Deals' for English regions", () => {
    const t = regionHomeTitle("Penticton Food Deals", "en");
    expect(t).toBe("Penticton Deals Today -- Happy Hours & Food Specials");
    expect(t.match(/Deals/g)).toHaveLength(1);
  });

  it("uses the whole city name for multi-word regions", () => {
    expect(regionHomeTitle("Sherwood Park Food Deals", "en")).toBe("Sherwood Park Deals Today -- Happy Hours & Food Specials");
  });

  it("leaves French regions on their existing title", () => {
    expect(regionHomeTitle("Laval Bons Plans", "fr")).toBe("Laval Bons Plans -- Food & Drink Deals Today");
  });
});

describe("blogIndexDescription", () => {
  it("names the region's own area, never another city", () => {
    const d = blogIndexDescription("Sherwood Park Food Deals", "en");
    expect(d).toContain("Sherwood Park");
    expect(d).not.toContain("Kelowna");
  });

  it("gives every English region a different description", () => {
    expect(blogIndexDescription("Kelowna Food Deals", "en")).not.toBe(blogIndexDescription("Penticton Food Deals", "en"));
  });

  it("keeps Kelowna's description as it was", () => {
    expect(blogIndexDescription("Kelowna Food Deals", "en")).toBe(
      "Guides to Kelowna food and drink specials, happy hours, and wing nights -- grounded in what we've actually verified, not generic filler."
    );
  });

  it("leaves French regions on their existing wording", () => {
    expect(blogIndexDescription("Laval Bons Plans", "fr")).toBe(
      "Guides sur les spéciaux repas et boissons, les heures d'apéro et les soirées thématiques -- vérifiés sur place, pas du contenu générique."
    );
  });
});

describe("venueTitle", () => {
  it("promises happy hour and menu only when the venue has specials or menu items", () => {
    expect(venueTitle({ name: "Simbongsa", brandName: "Kelowna Food Deals", language: "en", hasSpecialsOrMenu: true })).toEqual({
      absolute: "Simbongsa Happy Hour & Menu -- Kelowna",
    });
  });

  it("keeps a plain title for a venue with nothing on file", () => {
    expect(venueTitle({ name: "Simbongsa", brandName: "Kelowna Food Deals", language: "en", hasSpecialsOrMenu: false })).toEqual({
      absolute: "Simbongsa -- Kelowna",
    });
  });

  it("uses the full city name for multi-word regions", () => {
    expect(venueTitle({ name: "The Pub", brandName: "Sherwood Park Food Deals", language: "en", hasSpecialsOrMenu: true })).toEqual({
      absolute: "The Pub Happy Hour & Menu -- Sherwood Park",
    });
  });

  it("leaves French venues on the existing region template", () => {
    expect(venueTitle({ name: "Chez Paul", brandName: "Laval Bons Plans", language: "fr", hasSpecialsOrMenu: true })).toBe("Chez Paul");
  });
});

describe("dayPageTitle", () => {
  it("leads with the words people search: area, food deals, the weekday", () => {
    expect(dayPageTitle("Regina", "Friday")).toBe("Regina Food Deals on Friday: Happy Hour & Specials");
    expect(dayPageTitle("Sherwood Park", "Wednesday")).toBe("Sherwood Park Food Deals on Wednesday: Happy Hour & Specials");
  });

  it("does not repeat the brand, since the page title bypasses the site template", () => {
    expect(dayPageTitle("Kelowna", "Monday").match(/Food Deals/g)).toHaveLength(1);
  });
});

describe("venueDescription", () => {
  const base = { name: "Ask Pablo", address: "269 Lawrence Ave, Kelowna, BC", language: "en" };

  it("leads with the real deals, with price and days", () => {
    const d = venueDescription({
      ...base,
      deals: [
        { title: "Power Taps", priceCents: 800, dayLabel: "Fri-Sat" },
        { title: "Double Margs", priceCents: 1000, dayLabel: "Wed" },
      ],
    });
    expect(d).toBe("Ask Pablo, 269 Lawrence Ave, Kelowna, BC: Power Taps $8 (Fri-Sat), Double Margs $10 (Wed). Checked by TodaysTab.");
  });

  it("keeps a deal with no price or day short", () => {
    const d = venueDescription({ ...base, deals: [{ title: "Mariscos Seafood Platter", priceCents: null, dayLabel: null }] });
    expect(d).toContain("Mariscos Seafood Platter.");
  });

  it("lists at most three deals and stays under 160 characters", () => {
    const deals = Array.from({ length: 6 }, (_, i) => ({ title: `Special number ${i + 1} with a long name`, priceCents: 999, dayLabel: "Mon-Fri" }));
    const d = venueDescription({ ...base, deals });
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d).not.toContain("Special number 4");
  });

  it("falls back to the generic line with no deals, and for French regions", () => {
    expect(venueDescription({ ...base, deals: [] })).toBe("Current food/drink specials, events, and info for Ask Pablo -- 269 Lawrence Ave, Kelowna, BC. Verified, not guessed.");
    expect(venueDescription({ ...base, language: "fr", deals: [{ title: "X", priceCents: 500, dayLabel: "Lun" }] })).toBe(
      "Spéciaux repas et boissons, événements et informations pour Ask Pablo -- 269 Lawrence Ave, Kelowna, BC. Vérifiés, pas devinés."
    );
  });
});

describe("site home page title and description (2026-12-17)", () => {
  it("keeps the title and snippet inside what Google shows", () => {
    expect(SITE_HOME_TITLE.length).toBeLessThanOrEqual(60);
    expect(SITE_HOME_DESCRIPTION.length).toBeGreaterThanOrEqual(110);
    expect(SITE_HOME_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("says what the site lists and names the brand", () => {
    expect(SITE_HOME_TITLE).toContain("TodaysTab");
    expect(SITE_HOME_TITLE.toLowerCase()).toContain("happy hour");
    expect(SITE_HOME_DESCRIPTION.toLowerCase()).toContain("happy hour");
  });

  it("names no single city, since the home page is the city picker", () => {
    expect(`${SITE_HOME_TITLE} ${SITE_HOME_DESCRIPTION}`).not.toMatch(/Kelowna/);
  });
});
