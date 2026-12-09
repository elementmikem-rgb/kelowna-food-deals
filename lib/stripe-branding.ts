// What a TodaysTab Checkout page shows. The Stripe account is shared with other
// products (Photaro, Callova), so its own business name and card statement
// text belong to the account, not to this site. Each Checkout names TodaysTab
// at the top of the page, and one-time payments add TODAYSTAB to the card line
// so a buyer recognises the charge. Receipts and terms still carry the
// account's business name (a Stripe rule for per-checkout branding).

const SITE = `https://${process.env.PATH_BASED_DOMAIN ?? "todaystab.com"}`;

export function checkoutBranding() {
  return {
    display_name: "TodaysTab",
    icon: { type: "url" as const, url: `${SITE}/apple-touch-icon.png` },
  };
}

/**
 * For `mode: "payment"` only. A subscription takes its card text from its
 * Stripe product's statement descriptor, which is set in Stripe.
 */
export const ONE_TIME_PAYMENT_DATA = {
  statement_descriptor_suffix: "TODAYSTAB",
};
