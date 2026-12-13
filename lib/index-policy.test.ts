import { describe, it, expect } from "vitest";
import { leanNoindex, LEAN_INDEX } from "./index-policy";

describe("leanNoindex", () => {
  it("keeps the site home, region homes and the blog indexable", () => {
    for (const k of ["site-home", "region-home", "blog-index", "blog-post"] as const) {
      expect(leanNoindex(k, true)).toBe(false);
    }
  });

  it("hides venue and template pages while the lean policy is on", () => {
    for (const k of ["venue", "town", "day", "category", "tag", "events", "event-type", "monthly", "nightlife"] as const) {
      expect(leanNoindex(k, true)).toBe(true);
    }
  });

  it("hides nothing when the lean policy is off", () => {
    expect(leanNoindex("venue", false)).toBe(false);
    expect(leanNoindex("day", false)).toBe(false);
  });

  it("is switched on", () => {
    expect(LEAN_INDEX).toBe(true);
  });
});
