import { describe, it, expect } from "vitest";
import {
  addEventRow,
  addSpecialRow,
  emptyCounts,
  isEmptyCategoryPage,
  isEmptyEventsPage,
  isEmptyEventTypePage,
} from "./landing-page-rules";

// 2026-11-28: 259 category and event pages showed "No specials found" / "No recurring events found"
// and were open to Google. Pages with nothing on ANY day are noindex and out of the sitemap.
describe("landing page emptiness rules", () => {
  it("treats a region with nothing at all as empty for every page", () => {
    const c = emptyCounts();
    expect(isEmptyCategoryPage(c, "wing_night")).toBe(true);
    expect(isEmptyEventTypePage(c, "trivia")).toBe(true);
    expect(isEmptyEventsPage(c)).toBe(true);
  });

  it("keeps a category page indexable when any special in that category exists", () => {
    const c = emptyCounts();
    addSpecialRow(c, "wing_night");
    expect(isEmptyCategoryPage(c, "wing_night")).toBe(false);
    expect(isEmptyCategoryPage(c, "happy_hour")).toBe(true);
  });

  it("keeps an event-type page indexable when that type exists, and the events page when any event exists", () => {
    const c = emptyCounts();
    addEventRow(c, "karaoke");
    expect(isEmptyEventTypePage(c, "karaoke")).toBe(false);
    expect(isEmptyEventTypePage(c, "trivia")).toBe(true);
    expect(isEmptyEventsPage(c)).toBe(false);
  });
});
