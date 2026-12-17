// The header's slot for the List/Map toggle (components/SiteHeader.tsx), which ViewToggle portals
// into after hydration. On pages that have a toggle the server HTML must already hold its space
// (~130x42px: it wraps onto a second row on a phone), or the header grows ~50px on hydration and
// shoves the whole board down (a layout shift). Pages without a toggle keep the slot collapsed.
export const VIEW_TOGGLE_SLOT_ID = "view-toggle-slot";

export function viewToggleSlotClass(reserve: boolean): string {
  return reserve ? "min-h-[42px] min-w-[130px]" : "empty:hidden";
}
