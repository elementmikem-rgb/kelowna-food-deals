import { describe, it, expect } from "vitest";
import { mergedInto, MERGED_VENUES } from "./merged-venues";

describe("mergedInto", () => {
  it("points a retired duplicate at the page that was kept", () => {
    expect(mergedInto(7994)).toBe(1475);
    expect(mergedInto(8003)).toBe(2297);
    expect(mergedInto(4830)).toBe(1314);
    expect(mergedInto(4826)).toBe(1315);
    expect(mergedInto(4829)).toBe(1315);
  });

  it("answers nothing for any other venue, including a kept one", () => {
    expect(mergedInto(1475)).toBeNull();
    expect(mergedInto(1)).toBeNull();
    expect(mergedInto(Number.NaN)).toBeNull();
  });

  it("never chains: a kept page is not itself retired", () => {
    for (const kept of Object.values(MERGED_VENUES)) expect(mergedInto(kept)).toBeNull();
  });
});
