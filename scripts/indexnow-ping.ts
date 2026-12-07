// Send URLs to IndexNow by hand. The nightly cron already sends pages that changed (lib/indexnow.ts).
// Usage: npx tsx scripts/indexnow-ping.ts [url ...]
// With no arguments it submits every blog guide URL found in the live sitemap.
import { readSitemap, submitUrls } from "../lib/indexnow";

async function main() {
  let urls = process.argv.slice(2);
  if (urls.length === 0) {
    urls = [...(await readSitemap()).matchAll(/<loc>([^<]*\/blog\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  }
  if (urls.length === 0) throw new Error("no URLs to submit");
  console.log(`submitted ${urls.length} URLs, status ${await submitUrls(urls)}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
