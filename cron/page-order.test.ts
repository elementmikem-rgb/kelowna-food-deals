import { describe, expect, it } from "vitest";
import { orderPagesForCutoff, pageRelevanceRank } from "./page-order";

const page = (url: string, chars: number) => ({ url, text: "x".repeat(chars) });

describe("pageRelevanceRank", () => {
  it("puts happy hour and specials pages first, then menus, then everything else, then events and blogs", () => {
    expect(pageRelevanceRank("https://acme.ca/happy-hour")).toBe(0);
    expect(pageRelevanceRank("https://acme.ca/daily-specials/")).toBe(0);
    expect(pageRelevanceRank("https://earls.ca/locations/kelowna/menu/")).toBe(1);
    expect(pageRelevanceRank("https://www.earls.ca/locations/kelowna")).toBe(2);
    expect(pageRelevanceRank("https://earls.ca/events/")).toBe(3);
    expect(pageRelevanceRank("https://earls.ca/blog/new-fall-menu-at-earls/")).toBe(3);
  });

  it("reads only the path, not the domain", () => {
    expect(pageRelevanceRank("https://happyhourbar.ca/")).toBe(2);
  });
});

describe("orderPagesForCutoff", () => {
  it("keeps the original order when everything fits, so content hashes do not change", () => {
    const pages = [page("https://a.ca/events", 100), page("https://a.ca/menu", 100)];
    expect(orderPagesForCutoff(pages, 60000).map((p) => p.url)).toEqual(["https://a.ca/events", "https://a.ca/menu"]);
  });

  it("moves the menu ahead of the location and events pages when the text is too long (Earls Kelowna, 2026-11)", () => {
    const pages = [
      page("https://www.earls.ca/locations/kelowna", 20000),
      page("https://earls.ca/events/", 20000),
      page("https://earls.ca/locations/kelowna/menu/", 26000),
      page("https://www.earls.ca/locations/kelowna/events/", 20000),
    ];
    expect(orderPagesForCutoff(pages, 60000).map((p) => p.url)).toEqual([
      "https://earls.ca/locations/kelowna/menu/",
      "https://www.earls.ca/locations/kelowna",
      "https://earls.ca/events/",
      "https://www.earls.ca/locations/kelowna/events/",
    ]);
  });

  it("keeps the original order among pages of the same rank", () => {
    const pages = [page("https://a.ca/drinks", 40000), page("https://a.ca/food-menu", 40000)];
    expect(orderPagesForCutoff(pages, 60000).map((p) => p.url)).toEqual(["https://a.ca/drinks", "https://a.ca/food-menu"]);
  });
});
