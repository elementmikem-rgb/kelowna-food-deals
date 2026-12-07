// IndexNow tells Bing (and the other engines that take it) which pages are new or changed.
// The key file public/<KEY>.txt proves we own the site.
const HOST = "todaystab.com";
const KEY = "0a6488b8bbeff4d4fa9bc33c3b8dc9d7";
const MAX_URLS = 10_000; // IndexNow's limit for one request
const DAY_MS = 86_400_000;

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>;

/** Sitemap pages dated since `since`. Pages with no date are left out: nothing says they changed. */
export function changedUrls(xml: string, since: Date): string[] {
  // A date with no time (blog posts) counts from the day before, so a new guide is not missed.
  const dayCutoff = Math.floor(since.getTime() / DAY_MS) * DAY_MS - DAY_MS;

  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, entry]) => {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const lastmod = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (!loc || !lastmod) return [];
    const time = Date.parse(lastmod);
    const dayOnly = !lastmod.includes("T") || lastmod.includes("T00:00:00");
    return time >= (dayOnly ? dayCutoff : since.getTime()) ? [loc] : [];
  });
}

export async function readSitemap(fetcher: Fetcher = fetch): Promise<string> {
  const res = await fetcher(`https://${HOST}/sitemap.xml`, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`sitemap returned ${res.status}`);
  return res.text();
}

export async function submitUrls(urls: string[], fetcher: Fetcher = fetch): Promise<number> {
  const res = await fetcher("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: urls.slice(0, MAX_URLS),
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
  return res.status;
}

/** Sends the pages that changed since `since`. */
export async function pingChangedPages(
  since: Date,
  { fetcher = fetch, waitMs = 60_000 }: { fetcher?: Fetcher; waitMs?: number } = {},
): Promise<{ submitted: number; status: number | null }> {
  // The sitemap is cached for an hour and the first request after that still gets the old copy
  // while a new one is built. So ask, wait, and use the second answer.
  await readSitemap(fetcher);
  await new Promise((resolve) => setTimeout(resolve, waitMs));
  const urls = changedUrls(await readSitemap(fetcher), since).slice(0, MAX_URLS);
  if (urls.length === 0) return { submitted: 0, status: null };
  return { submitted: urls.length, status: await submitUrls(urls, fetcher) };
}
