import { describe, it, expect } from "vitest";
import { regionPageEntries } from "./sitemap-entries";

const base = {
  baseUrl: "https://todaystab.com/halifax",
  townSlugs: ["dartmouth"],
  hasEventsPage: true,
  categorySlugs: ["wing-night"],
  tagSlugs: ["beer-specials"],
  eventTypeSlugs: ["trivia"],
  small: false,
};
const urls = (e: { url: string }[]) => e.map((x) => x.url.replace("https://todaystab.com", ""));

describe("regionPageEntries", () => {
  it("lists weekday and category pages for a large region", () => {
    const u = urls(regionPageEntries(base));
    expect(u).toContain("/halifax/monday");
    expect(u).toContain("/halifax/sunday");
    expect(u).toContain("/halifax/wing-night");
  });

  it("leaves weekday and category pages out for a small region, and keeps the rest", () => {
    const u = urls(regionPageEntries({ ...base, small: true }));
    expect(u.filter((x) => /(day|wing-night)$/.test(x))).toEqual([]);
    expect(u).toEqual(
      expect.arrayContaining(["/halifax", "/halifax/dartmouth", "/halifax/events", "/halifax/beer-specials", "/halifax/events/trivia", "/halifax/monthly", "/halifax/blog"]),
    );
  });

  it("claims no last-changed date for template pages", () => {
    expect(regionPageEntries(base).filter((e) => "lastModified" in e)).toEqual([]);
  });

  it("leaves the events page out when the region has no events", () => {
    expect(urls(regionPageEntries({ ...base, hasEventsPage: false }))).not.toContain("/halifax/events");
  });

  it("lists only the region home and the blog index under the lean policy", () => {
    expect(urls(regionPageEntries({ ...base, lean: true }))).toEqual(["/halifax", "/halifax/blog"]);
  });
});
