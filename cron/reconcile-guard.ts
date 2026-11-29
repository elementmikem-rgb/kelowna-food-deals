// Guards that stop the nightly scrape from archiving real deals it simply failed to see.
// Found 2026-11-29: 64 venues had shrunk to 0 or 1 special within a month (Earls Kelowna,
// Moxies, Blowers & Grafton, Hotel Eldorado). cron/wipe-guard.ts already holds a drop to ZERO;
// these cover the other ways the same thing happened.

// 1. Incomplete page text. A venue's pages are fetched and joined before extraction. When one
// page failed (earls.ca/menu/ went 404, Hotel Eldorado's dining page timed out) or the joined
// text ran past the extraction cutoff (Blowers & Grafton, 11 pages), the deals on the missing
// part were archived as if the venue had dropped them. With incomplete text, the run may add
// and refresh deals but archives nothing. The note is stored as the scrape run's error so the
// venue shows on the admin scrape-health page until someone fixes the link.
export const INCOMPLETE_PREFIX = "incomplete: ";
const MAX_NOTE_CHARS = 1000;

export function describeIncompleteFetch(fetchErrors: string[], charsPastCutoff: number): string | null {
  const parts: string[] = [];
  if (fetchErrors.length > 0) parts.push(`${fetchErrors.length} page(s) failed (${fetchErrors.join("; ")})`);
  if (charsPastCutoff > 0) parts.push(`${charsPastCutoff} characters past the text cutoff`);
  if (parts.length === 0) return null;
  const note = `${INCOMPLETE_PREFIX}${parts.join("; ")}; nothing archived`;
  return note.length <= MAX_NOTE_CHARS ? note : `${note.slice(0, MAX_NOTE_CHARS - 3)}...`;
}

export function isIncompleteNote(note: string | null | undefined): boolean {
  return typeof note === "string" && note.startsWith(INCOMPLETE_PREFIX);
}

// 2. A sudden big drop. Moxies Red Deer went from 15 specials to 1 in one run while its page
// still advertised them. When a run would archive more than 60% of a venue's specials (5 or
// more), the run adds and refreshes but archives nothing, logs why, and does not record the
// content hash, so the next run extracts again. If that next run would make the same kind of
// drop, it is applied: a venue that really cut its menu is updated one run late, a one-off bad
// extraction never reaches the site.
export const BIG_DROP_MIN_EXISTING = 5;
export const BIG_DROP_SHARE = 0.6;
export const BIG_DROP_HELD_PREFIX = "held: would archive ";

export function bigDropMessage(existing: number, toArchive: number): string {
  return `${BIG_DROP_HELD_PREFIX}${toArchive} of ${existing} specials; kept them, will apply if the next run agrees`;
}

export function shouldHoldBigDrop(existing: number, toArchive: number, previousRunError: string | null): boolean {
  if (existing < BIG_DROP_MIN_EXISTING) return false;
  if (toArchive / existing <= BIG_DROP_SHARE) return false;
  return !(previousRunError ?? "").startsWith(BIG_DROP_HELD_PREFIX);
}
