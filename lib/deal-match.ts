// Decides whether a freshly extracted special is one the venue already has. The model words the
// same line differently from one read to the next ("Margherita Pizza" / "Happy Hour Margherita
// Pizza"), and matching letter for letter added a second copy and counted the first as removed.
//
// Strict on purpose: day, price, times and monthly flag must be identical, nothing in the two
// texts may contradict (size, discount amount, red/white, draught/bottle), and the titles must
// name the same thing. "House Wine" and "House Beer" at the same price never match.

export interface MatchableSpecial {
  title: string;
  description: string | null;
  priceCents: number | null;
  dayOfWeek: number | null;
  isMonthly: boolean;
  startTime: string | null;
  endTime: string | null;
  // The extraction_notes column: `evidence: "<the line quoted from the page>"`.
  notes?: string | null;
}

// Postgres returns "15:00:00", the extraction returns "15:00".
export function normalizeTime(t: string | null): string | null {
  return t === null ? null : t.slice(0, 5);
}

// Words that say when or how a deal is offered, not what is being sold.
const FILLER = new Set(
  (
    "happy hour hh special deal feature featured promo promotion offer daily everyday every day night nite all " +
    "the a an of and or on at with for from our " +
    "monday tuesday wednesday thursday friday saturday sunday " +
    "lundi mardi mercredi jeudi vendredi samedi dimanche " +
    "de du des la le les au aux et ou"
  ).split(" ")
);

function fold(s: string): string {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function singular(word: string): string {
  return word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word;
}

const SIZE_RE = /(\d+(?:\.\d+)?)\s*-?\s*(oz|ml|cl|lbs?|pounds?|pcs?|pieces?|inch|po|")(?![a-z])/g;

function titleWords(title: string): string[] {
  const words = fold(title)
    .replace(SIZE_RE, " ") // sizes are compared separately
    .replace(/\$\s?\d+(?:\.\d+)?|\d+(?:[.,]\d+)?\s?\$/g, " ") // so is the price
    .split(/[^a-z0-9%]+/)
    .filter(Boolean)
    .map(singular)
    .filter((w) => !FILLER.has(w));
  return [...new Set(words)].sort();
}

function quoteOf(notes: string | null | undefined): string {
  const quoted = /evidence:\s*"([\s\S]*)"/.exec(notes ?? "")?.[1] ?? "";
  return fold(quoted).replace(/[^a-z0-9$%]+/g, "");
}

function found(text: string, re: RegExp, value: (m: RegExpMatchArray) => string): Set<string> {
  return new Set([...text.matchAll(re)].map(value));
}

const UNITS: Record<string, string> = { lbs: "lb", pound: "lb", pounds: "lb", pcs: "pc", piece: "pc", pieces: "pc", po: "inch", '"': "inch" };

// Facts that tell two otherwise similar deals apart. When both sides state one and they share
// nothing, they are different deals.
function facts(s: MatchableSpecial): Set<string>[] {
  const text = fold(`${s.title} ${s.description ?? ""}`);
  return [
    found(text, SIZE_RE, (m) => `${m[1]}${UNITS[m[2]] ?? m[2]}`),
    found(text, /\$\s?(\d+(?:\.\d+)?)\s*off\b|(\d+)\s?%|(½|\b1\/2\b|\bhalf\b|\bmoitie\b)/g, (m) =>
      m[1] ? `$${m[1]}` : m[2] ? `${m[2]}%` : "50%"
    ),
    found(text, /\b(red|white|rose|rouge|blanc|blanche|sparkling)\b/g, (m) =>
      m[1] === "rouge" ? "red" : m[1].startsWith("blanc") ? "white" : m[1]
    ),
    found(text, /\b(draft|draught|tap|pints?|sleeves?|bottles?|cans?|pitchers?|jugs?|glass(?:es)?)\b/g, (m) =>
      /^(bottle|can)/.test(m[1]) ? "packaged" : /^(pitcher|jug)/.test(m[1]) ? "pitcher" : /^glass/.test(m[1]) ? "glass" : "draught"
    ),
  ];
}

function contradicts(a: MatchableSpecial, b: MatchableSpecial): boolean {
  const fa = facts(a);
  const fb = facts(b);
  return fa.some((set, i) => set.size > 0 && fb[i].size > 0 && ![...set].some((v) => fb[i].has(v)));
}

// 0 = different deals. Higher = more certainly the same one.
export function matchScore(a: MatchableSpecial, b: MatchableSpecial): number {
  if (
    a.priceCents !== b.priceCents ||
    a.dayOfWeek !== b.dayOfWeek ||
    a.isMonthly !== b.isMonthly ||
    normalizeTime(a.startTime) !== normalizeTime(b.startTime) ||
    normalizeTime(a.endTime) !== normalizeTime(b.endTime)
  ) {
    return 0;
  }
  if (a.title === b.title && a.description === b.description) return 4;
  if (contradicts(a, b)) return 0;
  const wa = titleWords(a.title);
  const wb = titleWords(b.title);
  // A title made only of filler ("Happy Hour") names nothing: only the same title counts.
  if (wa.length === 0 || wb.length === 0) return fold(a.title).trim() === fold(b.title).trim() ? 3 : 0;
  if (wa.join("") === wb.join("")) return 3;
  // One title has extra words ("Bin 36 Mr. Bean Burger" / "Mr. Bean Burger"). Extra words can
  // also mean a different item ("Beer" / "Craft Beer"), so both must quote the same page line.
  const [short, long] = wa.length < wb.length ? [wa, wb] : [wb, wa];
  const quote = quoteOf(a.notes);
  if (quote && quote === quoteOf(b.notes) && short.every((w) => long.includes(w))) return 2;
  return 0;
}

// Pairs each incoming special with at most one existing row, surest pairs first. Returns
// incoming index -> existing row. Order of `existing` breaks ties.
export function matchSpecials<T extends MatchableSpecial>(existing: T[], incoming: MatchableSpecial[]): Map<number, T> {
  const pairs: { score: number; i: number; j: number }[] = [];
  incoming.forEach((s, i) =>
    existing.forEach((row, j) => {
      const score = matchScore(row, s);
      if (score > 0) pairs.push({ score, i, j });
    })
  );
  pairs.sort((x, y) => y.score - x.score || x.j - y.j || x.i - y.i);
  const matches = new Map<number, T>();
  const taken = new Set<number>();
  for (const { i, j } of pairs) {
    if (matches.has(i) || taken.has(j)) continue;
    matches.set(i, existing[j]);
    taken.add(j);
  }
  return matches;
}
