import { describe, expect, it } from "vitest";
import {
  BIG_DROP_HELD_PREFIX,
  INCOMPLETE_PREFIX,
  bigDropMessage,
  describeIncompleteFetch,
  isIncompleteNote,
  shouldHoldBigDrop,
} from "./reconcile-guard";

describe("describeIncompleteFetch", () => {
  it("is null when every page loaded and nothing was cut off", () => {
    expect(describeIncompleteFetch([], 0)).toBeNull();
  });

  it("names the failed page (Earls Kelowna, earls.ca/menu 404, 2026-11-27)", () => {
    const note = describeIncompleteFetch(["https://www.earls.ca/menu/: HTTP 404"], 0)!;
    expect(note.startsWith(INCOMPLETE_PREFIX)).toBe(true);
    expect(note).toContain("https://www.earls.ca/menu/: HTTP 404");
  });

  it("reports text past the cutoff (Blowers & Grafton, 11 pages, 2026-11-28)", () => {
    const note = describeIncompleteFetch([], 55410)!;
    expect(note.startsWith(INCOMPLETE_PREFIX)).toBe(true);
    expect(note).toContain("55410");
  });

  it("stays short enough to store", () => {
    const many = Array.from({ length: 200 }, (_, i) => `https://example.com/page-${i}: HTTP 404`);
    expect(describeIncompleteFetch(many, 0)!.length).toBeLessThanOrEqual(1000);
  });

  it("is recognised again from a stored note", () => {
    expect(isIncompleteNote(describeIncompleteFetch(["x: HTTP 500"], 0))).toBe(true);
    expect(isIncompleteNote(null)).toBe(false);
    expect(isIncompleteNote("batch extraction failed: boom")).toBe(false);
  });
});

describe("shouldHoldBigDrop", () => {
  it("holds Moxies Red Deer going from 15 specials to 1 (2026-11-25)", () => {
    expect(shouldHoldBigDrop(15, 14, null)).toBe(true);
  });

  it("holds a drop of more than 60% at a venue with 5 or more specials", () => {
    expect(shouldHoldBigDrop(5, 4, null)).toBe(true);
    expect(shouldHoldBigDrop(10, 7, null)).toBe(true);
  });

  it("lets ordinary turnover through", () => {
    expect(shouldHoldBigDrop(10, 6, null)).toBe(false);
    expect(shouldHoldBigDrop(20, 3, null)).toBe(false);
  });

  it("lets small venues change freely", () => {
    expect(shouldHoldBigDrop(4, 4, null)).toBe(false);
    expect(shouldHoldBigDrop(2, 2, null)).toBe(false);
  });

  it("applies the drop when the previous run already held the same kind of drop", () => {
    expect(shouldHoldBigDrop(15, 14, bigDropMessage(15, 14))).toBe(false);
    expect(bigDropMessage(15, 14).startsWith(BIG_DROP_HELD_PREFIX)).toBe(true);
  });

  it("still holds when the previous run failed for some other reason", () => {
    expect(shouldHoldBigDrop(15, 14, "batch extraction failed: timeout")).toBe(true);
    expect(shouldHoldBigDrop(15, 14, describeIncompleteFetch(["x: HTTP 404"], 0))).toBe(true);
  });
});
