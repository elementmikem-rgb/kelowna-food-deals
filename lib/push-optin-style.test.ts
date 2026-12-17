import { describe, it, expect } from "vitest";
import { PUSH_OPTIN_CLASS } from "./push-optin-style";

describe("PUSH_OPTIN_CLASS", () => {
  it("floats out of the page flow, so showing it cannot shift the board", () => {
    expect(PUSH_OPTIN_CLASS.split(" ")).toContain("fixed");
  });

  it("clears the chat bubble and sits under the install prompt", () => {
    expect(PUSH_OPTIN_CLASS).toContain("bottom-[calc(5rem+env(safe-area-inset-bottom))]");
    expect(PUSH_OPTIN_CLASS).toContain("z-30");
  });
});
