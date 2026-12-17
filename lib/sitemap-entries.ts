import type { MetadataRoute } from "next";
import { DAY_SLUGS } from "./day-slugs";

// The template pages of one region. Pure, so tests need no database; app/sitemap.ts gathers the
// inputs. No lastModified here: nothing records when these pages really changed, and claiming "just
// now" on every read teaches Google to ignore the dates on the pages where they are real.
export function regionPageEntries(input: {
  baseUrl: string;
  townSlugs: string[];
  hasEventsPage: boolean;
  categorySlugs: string[]; // only categories that have something listed
  tagSlugs: string[];
  eventTypeSlugs: string[]; // only event types that have something listed
  small: boolean; // lib/region-size.ts
  // lib/index-policy.ts: when on, only the region home and the blog index are listed.
  lean?: boolean;
  // lib/blog-data.ts hasOwnBlogPosts: a blog index with no guide of its own is noindex, so unlisted.
  blogIndexIndexable?: boolean;
}): MetadataRoute.Sitemap {
  const { baseUrl, small } = input;
  const lean = input.lean ?? false;
  const blogIndex = input.blogIndexIndexable ?? true;
  const page = (path: string, changeFrequency: "hourly" | "daily" | "weekly", priority: number) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  });

  if (lean) {
    return [
      page("", "hourly", 1),
      ...(blogIndex ? [page("/blog", "weekly", 0.5)] : []),
    ];
  }

  return [
    ...input.townSlugs.map((s) => page(`/${s}`, "daily", 0.7)),
    page("", "hourly", 1),
    ...(input.hasEventsPage ? [page("/events", "hourly", 0.8)] : []),
    // Per-day-of-week and per-category landing pages (e.g. /kelowna/saturday, /kelowna/wing-night),
    // served by app/[region]/[slug]/page.tsx. Noindex in small regions, so not listed there.
    ...(small ? [] : DAY_SLUGS.map((s) => page(`/${s}`, "daily", 0.7))),
    ...(small ? [] : input.categorySlugs.map((s) => page(`/${s}`, "daily", 0.7))),
    ...input.tagSlugs.map((s) => page(`/${s}`, "daily", 0.7)),
    // Per-event-type pages (e.g. /kelowna/events/trivia).
    ...input.eventTypeSlugs.map((s) => page(`/events/${s}`, "daily", 0.7)),
    page("/monthly", "daily", 0.5),
    ...(blogIndex ? [page("/blog", "weekly", 0.5)] : []),
    // Not listed: /archive, /submit, /advertise and /privacy are all noindex.
  ];
}
