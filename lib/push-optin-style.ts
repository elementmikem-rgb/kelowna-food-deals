// Layout of the "get notified about flash deals" card (components/PushOptIn.tsx). It appears after an
// async check, so it must not take space in the page flow: inserted above the board it pushed the whole
// board down ~106px (a layout shift). Floating it at the bottom moves nothing. Same bottom offset as
// the install prompt, one layer below it, so a dismissed install prompt reveals this one.
export const PUSH_OPTIN_CLASS =
  "fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-2xl border border-border bg-surface shadow-[0_4px_20px_rgba(42,40,24,0.18)] p-3 flex items-center gap-3";
