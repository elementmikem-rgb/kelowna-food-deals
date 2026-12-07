import { describe, expect, it, vi } from "vitest";
import { changedUrls, pingChangedPages } from "./indexnow";

const url = (loc: string, lastmod?: string) =>
  `<url>\n<loc>${loc}</loc>\n${lastmod ? `<lastmod>${lastmod}</lastmod>\n` : ""}</url>\n`;
const sitemap = (...urls: string[]) => `<?xml version="1.0"?><urlset>\n${urls.join("")}</urlset>`;
const since = new Date("2026-12-07T13:00:00.000Z");

describe("changedUrls", () => {
  it("keeps pages dated at or after the start of the run", () => {
    const xml = sitemap(
      url("https://todaystab.com/a", "2026-12-07T15:55:54.457Z"),
      url("https://todaystab.com/b", "2026-12-07T13:00:00.000Z"),
      url("https://todaystab.com/c", "2026-12-07T12:59:59.000Z"),
    );
    expect(changedUrls(xml, since)).toEqual(["https://todaystab.com/a", "https://todaystab.com/b"]);
  });

  // Blog posts carry a day, not a time. A guide dated today or yesterday may not have been sent yet.
  it("keeps day-only dates from the day before the run onwards", () => {
    const xml = sitemap(
      url("https://todaystab.com/today", "2026-12-07T00:00:00.000Z"),
      url("https://todaystab.com/yesterday", "2026-12-06"),
      url("https://todaystab.com/older", "2026-12-05T00:00:00.000Z"),
    );
    expect(changedUrls(xml, since)).toEqual(["https://todaystab.com/today", "https://todaystab.com/yesterday"]);
  });

  it("skips pages with no date and does not borrow the next page's date", () => {
    const xml = sitemap(url("https://todaystab.com/undated"), url("https://todaystab.com/a", "2026-12-07T14:00:00Z"));
    expect(changedUrls(xml, since)).toEqual(["https://todaystab.com/a"]);
  });
});

describe("pingChangedPages", () => {
  const xml = sitemap(url("https://todaystab.com/a", "2026-12-07T14:00:00Z"));

  function fakeFetch(body: string, status = 200) {
    return vi.fn(async (input: string, init?: RequestInit) =>
      init?.method === "POST" ? new Response("nope", { status }) : new Response(body),
    );
  }

  it("reads the sitemap twice, so a stale cached copy gets replaced, then submits", async () => {
    const fetcher = fakeFetch(xml, 202);
    await expect(pingChangedPages(since, { fetcher, waitMs: 0 })).resolves.toEqual({ submitted: 1, status: 202 });
    expect(fetcher).toHaveBeenCalledTimes(3);
    expect(JSON.parse(String(fetcher.mock.calls[2][1]?.body)).urlList).toEqual(["https://todaystab.com/a"]);
  });

  it("submits nothing when no page changed", async () => {
    const fetcher = fakeFetch(sitemap());
    await expect(pingChangedPages(since, { fetcher, waitMs: 0 })).resolves.toEqual({ submitted: 0, status: null });
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("throws when IndexNow refuses the list", async () => {
    await expect(pingChangedPages(since, { fetcher: fakeFetch(xml, 403), waitMs: 0 })).rejects.toThrow("403");
  });
});
