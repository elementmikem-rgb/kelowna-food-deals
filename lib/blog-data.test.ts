import { describe, it, expect } from "vitest";
import { getBlogPost, getBlogPostsForRegion, blogCanonicalPath, isCanonicalBlogCopy, hasOwnBlogPosts } from "./blog-data";
import { buildBlogJsonLd } from "./blog-schema";

describe("blogCanonicalPath (one copy of a site-wide post for Google, 2026-11-28)", () => {
  const siteWide = getBlogPost("how-we-verify-every-special", "red-deer")!;
  const scoped = getBlogPost("best-wing-nights-kelowna", "kelowna")!;

  it("finds both posts these tests rely on", () => {
    expect(siteWide).toBeDefined();
    expect(scoped).toBeDefined();
  });

  it("points every region's copy of a site-wide post at the Kelowna copy", () => {
    expect(blogCanonicalPath(siteWide, "red-deer")).toBe("/kelowna/blog/how-we-verify-every-special");
    expect(blogCanonicalPath(siteWide, "london")).toBe("/kelowna/blog/how-we-verify-every-special");
    expect(blogCanonicalPath(siteWide, "kelowna")).toBe("/kelowna/blog/how-we-verify-every-special");
  });

  it("leaves a region-scoped post canonical to its own region", () => {
    expect(blogCanonicalPath(scoped, "kelowna")).toBe("/kelowna/blog/best-wing-nights-kelowna");
  });

  it("lists only the canonical copy in the sitemap", () => {
    expect(isCanonicalBlogCopy(siteWide, "kelowna")).toBe(true);
    expect(isCanonicalBlogCopy(siteWide, "red-deer")).toBe(false);
    expect(isCanonicalBlogCopy(scoped, "kelowna")).toBe(true);
  });

  it("uses the canonical URL in the post's structured data", () => {
    const ld = buildBlogJsonLd(siteWide, { slug: "red-deer", brandName: "Red Deer Food Deals" }, "https://todaystab.com");
    const graph = (ld["@graph"] as Array<Record<string, unknown>> | undefined) ?? [ld];
    const posting = graph.find((n) => n["@type"] === "BlogPosting");
    expect(posting?.mainEntityOfPage).toBe("https://todaystab.com/kelowna/blog/how-we-verify-every-special");
  });
});

describe("getBlogPost", () => {
  it("returns a region-scoped post under its own region", () => {
    expect(getBlogPost("best-wing-nights-kelowna", "kelowna")).toBeDefined();
  });

  it("returns undefined for a region-scoped post under a different region", () => {
    // Regression test for the duplicate-content bug fixed 2026-10-02: every blog
    // post used to render under every region's /[region]/blog/[slug] URL, so
    // Kelowna-specific content (real Kelowna venue names) was reachable, sitemap
    // listed, and declared canonical at ~97 different region URLs at once.
    expect(getBlogPost("best-wing-nights-kelowna", "red-deer")).toBeUndefined();
  });

  it("returns a region-agnostic post (no `regions` field) under any region", () => {
    expect(getBlogPost("how-we-verify-every-special", "red-deer")).toBeDefined();
    expect(getBlogPost("how-we-verify-every-special", "kelowna")).toBeDefined();
  });

  it("returns undefined for an unknown slug", () => {
    expect(getBlogPost("does-not-exist", "kelowna")).toBeUndefined();
  });
});

describe("getBlogPostsForRegion", () => {
  it("excludes region-scoped posts from an unrelated region's listing", () => {
    const posts = getBlogPostsForRegion("red-deer");
    expect(posts.some((p) => p.slug === "best-wing-nights-kelowna")).toBe(false);
  });

  it("includes region-scoped posts in their own region's listing", () => {
    const posts = getBlogPostsForRegion("kelowna");
    expect(posts.some((p) => p.slug === "best-wing-nights-kelowna")).toBe(true);
  });

  it("includes region-agnostic posts in every region's listing", () => {
    expect(getBlogPostsForRegion("red-deer").some((p) => p.slug === "how-we-verify-every-special")).toBe(true);
    expect(getBlogPostsForRegion("kelowna").some((p) => p.slug === "how-we-verify-every-special")).toBe(true);
  });
});

describe("hasOwnBlogPosts (a blog index worth indexing, 2026-12-17)", () => {
  it("is true for a region with a guide written for it", () => {
    expect(hasOwnBlogPosts("kelowna")).toBe(true);
  });

  it("is false for a region that only shows the site-wide post", () => {
    expect(getBlogPostsForRegion("sherwood-park").map((p) => p.slug)).toEqual(["how-we-verify-every-special"]);
    expect(hasOwnBlogPosts("sherwood-park")).toBe(false);
  });

  it("is false for a region the blog has never heard of", () => {
    expect(hasOwnBlogPosts("not-a-region")).toBe(false);
  });
});
