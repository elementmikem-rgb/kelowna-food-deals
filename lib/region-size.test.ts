import { describe, it, expect } from "vitest";
import { isSmallRegion, SMALL_REGION_MIN_VENUES } from "./region-size";

// 2026-12-02: Google dropped the site. Weekday and category pages in regions with few venues are
// near-copies of the region home page, so they are kept out of the index until the region grows.
describe("isSmallRegion", () => {
  it("draws the line at 20 venues with something live", () => {
    expect(SMALL_REGION_MIN_VENUES).toBe(20);
    expect(isSmallRegion(0)).toBe(true);
    expect(isSmallRegion(19)).toBe(true);
    expect(isSmallRegion(20)).toBe(false);
  });
});
