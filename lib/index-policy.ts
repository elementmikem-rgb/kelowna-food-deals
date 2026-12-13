// Which public pages we ask Google to index.
//
// 2026-12-13: Google has shown the site almost nowhere since Oct 12, 2026 (Search Console: about
// 12,000 impressions a week in early October, about 10 a week in December, no manual action) while
// it left ~93% of the ~5,500 sitemap pages unindexed ("Discovered/Crawled - currently not indexed").
// Most of those pages are venue pages and per-day / per-category / per-event-type templates built
// from the same listings as the region home page. So for now we offer Google only the strongest
// pages: the site home, each region's home page and the blog. Everything else stays live, linked
// and followed (noindex, follow) and is left out of the sitemap.
//
// To go back to indexing every page type, set LEAN_INDEX to false and redeploy; each page's own
// "empty page" rules then apply again exactly as before.
export const LEAN_INDEX = true;

export type PageKind =
  | "site-home"
  | "region-home"
  | "blog-index"
  | "blog-post"
  | "venue"
  | "town"
  | "day"
  | "category"
  | "tag"
  | "events"
  | "event-type"
  | "monthly"
  | "nightlife";

const LEAN_INDEXABLE: ReadonlySet<PageKind> = new Set<PageKind>(["site-home", "region-home", "blog-index", "blog-post"]);

// True when the lean policy keeps this kind of page out of the index (and out of the sitemap).
export function leanNoindex(kind: PageKind, lean: boolean = LEAN_INDEX): boolean {
  return lean && !LEAN_INDEXABLE.has(kind);
}

export const NOINDEX_FOLLOW = { index: false, follow: true } as const;
