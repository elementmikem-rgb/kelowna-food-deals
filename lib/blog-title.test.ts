import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/regions", () => ({ getCurrentRegion: async () => ({ slug: "surrey", language: "en" }) }));
vi.mock("@/lib/i18n", () => ({ getEffectiveLanguage: async () => "en" }));
vi.mock("@/lib/seo", () => ({ regionOgImages: () => [] }));
vi.mock("@/components/SiteHeader", () => ({ SiteHeader: () => null }));
vi.mock("@/components/SiteFooter", () => ({ SiteFooter: () => null }));

import { generateMetadata } from "@/app/[region]/blog/[slug]/page";

describe("blog post <title>", () => {
  // The region layout adds " -- {brand}" to every title, which made guides too long for search results.
  it("is the headline alone, without the site name on the end", async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: "happy-hours-surrey" }) });
    const headline = (meta.openGraph as { title: string }).title;
    expect(meta.title).toEqual({ absolute: headline });
  });
});
