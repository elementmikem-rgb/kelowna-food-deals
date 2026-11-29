// When a venue's pages together run past the extraction cutoff (MAX_PAGE_CHARS in
// cron/extract.ts), whatever comes last is never read. Pages were joined in the order their
// URLs were stored, so at Earls Kelowna the location page and two events pages came first and
// the happy hour, near the end of the menu page, fell past the cutoff (found 2026-11-29).
// Over the cutoff, pages are read most-relevant first. Under it the order is left alone, so a
// venue's content hash (and its "unchanged, skipped" saving) is not disturbed.

const DEAL_WORDS = /(happy|special|deal|promo|discount|hali|aperitivo|5-?a-?7|daily-?ritual)/i;
const MENU_WORDS = /(menu|drink|food|cocktail|wine|beer|bar|kitchen|eat|dine|dining|brunch|lunch|dinner)/i;
const LOW_WORDS = /(event|blog|news|career|job|gift|privacy|terms|contact|about|press|story|team|faq|reservation|book)/i;

function pathOf(url: string): string {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.hash}`;
  } catch {
    return url;
  }
}

// 0 = deals page, 1 = menu page, 2 = anything else (home, location), 3 = events, blog, about.
export function pageRelevanceRank(url: string): number {
  const path = pathOf(url);
  if (DEAL_WORDS.test(path)) return 0;
  if (LOW_WORDS.test(path)) return 3;
  if (MENU_WORDS.test(path)) return 1;
  return 2;
}

export function orderPagesForCutoff<T extends { url: string; text: string }>(pages: T[], cutoffChars: number): T[] {
  const total = pages.reduce((n, p) => n + p.text.length, 0);
  if (total <= cutoffChars) return pages;
  return pages
    .map((p, i) => ({ p, i, rank: pageRelevanceRank(p.url) }))
    .sort((a, b) => a.rank - b.rank || a.i - b.i)
    .map((x) => x.p);
}
