import type { EventType, SpecialCategory } from "@/db/schema";

// Pure rules for lib/landing-page-content.ts (kept apart so tests need no database).
// A category or event page with nothing on it on ANY day of the week is served noindex and left out
// of the sitemap; it comes back by itself once something is listed.

export interface LandingPageCounts {
  specialsByCategory: Partial<Record<SpecialCategory, number>>;
  eventsByType: Partial<Record<EventType, number>>;
  events: number;
}

export function emptyCounts(): LandingPageCounts {
  return { specialsByCategory: {}, eventsByType: {}, events: 0 };
}

export function addSpecialRow(counts: LandingPageCounts, category: SpecialCategory): void {
  counts.specialsByCategory[category] = (counts.specialsByCategory[category] ?? 0) + 1;
}

export function addEventRow(counts: LandingPageCounts, eventType: EventType): void {
  counts.events += 1;
  counts.eventsByType[eventType] = (counts.eventsByType[eventType] ?? 0) + 1;
}

export function isEmptyCategoryPage(counts: LandingPageCounts, category: SpecialCategory): boolean {
  return (counts.specialsByCategory[category] ?? 0) === 0;
}

export function isEmptyEventTypePage(counts: LandingPageCounts, eventType: EventType): boolean {
  return (counts.eventsByType[eventType] ?? 0) === 0;
}

export function isEmptyEventsPage(counts: LandingPageCounts): boolean {
  return counts.events === 0;
}
