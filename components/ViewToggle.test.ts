import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { ViewToggle } from "./ViewToggle";
import { VIEW_TOGGLE_SLOT_ID, viewToggleSlotClass } from "@/lib/view-toggle-slot";

// Cumulative layout shift, 2026-12-17: the List/Map toggle used to render in the page body in the
// server HTML, then jump into the header on hydration. That grew the header by ~50px and moved the
// whole board. The header now reserves the space, and the body renders nothing until it can portal.
describe("ViewToggle server render", () => {
  it("renders nothing in the page body, so hydration cannot move the board", () => {
    const html = renderToString(createElement(ViewToggle, { view: "list", onChange: () => {} }));
    expect(html).toBe("");
  });
});

describe("viewToggleSlotClass", () => {
  it("reserves the toggle's footprint on pages that have one", () => {
    const cls = viewToggleSlotClass(true);
    expect(cls).toContain("min-h-[42px]");
    expect(cls).toContain("min-w-[130px]");
    expect(cls).not.toContain("empty:hidden");
  });

  it("collapses to nothing on pages without a toggle", () => {
    expect(viewToggleSlotClass(false)).toBe("empty:hidden");
  });

  it("uses the id the toggle looks for", () => {
    expect(VIEW_TOGGLE_SLOT_ID).toBe("view-toggle-slot");
  });
});
