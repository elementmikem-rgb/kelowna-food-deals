"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Language } from "@/lib/i18n";
import { chatText } from "@/lib/chat-text";
import { VIEW_TOGGLE_SLOT_ID } from "@/lib/view-toggle-slot";

// List/Map switch. The board that owns the `view` state renders this, but the
// buttons are portalled into the header's #view-toggle-slot (see SiteHeader) so
// they sit in the top pill row, just before Share. The server HTML renders nothing
// here (the header reserves the space, lib/view-toggle-slot.ts), so hydration moves
// nothing. If a page has no slot, the toggle renders in place once mounted.
export function ViewToggle({ view, onChange, lang = "en" }: { view: "list" | "map"; onChange: (v: "list" | "map") => void; lang?: Language }) {
  const c = chatText(lang);
  // undefined = not looked up yet (server render and first client render): render nothing.
  const [slot, setSlot] = useState<HTMLElement | null | undefined>(undefined);
  useEffect(() => {
    setSlot(document.getElementById(VIEW_TOGGLE_SLOT_ID));
  }, []);

  const toggle = (
    <div className="flex gap-1 rounded-full border border-border p-1 text-sm self-start">
      {(["list", "map"] as const).map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          aria-pressed={view === v}
          className={`press-pill rounded-full px-4 py-1.5 font-medium capitalize ${
            view === v ? "bg-accent text-background" : "text-muted"
          }`}
        >
          {v === "list" ? c.list : c.map}
        </button>
      ))}
    </div>
  );

  if (slot === undefined) return null;
  return slot ? createPortal(toggle, slot) : toggle;
}
