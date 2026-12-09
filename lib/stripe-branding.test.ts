import { describe, expect, it } from "vitest";
import { checkoutBranding, ONE_TIME_PAYMENT_DATA } from "./stripe-branding";

// The Stripe account is shared with other products (Photaro, Callova), so each
// TodaysTab Checkout page names TodaysTab itself and puts it on the card line.
describe("TodaysTab Checkout branding", () => {
  it("names TodaysTab at the top of the page with the site's icon", () => {
    expect(checkoutBranding()).toEqual({
      display_name: "TodaysTab",
      icon: { type: "url", url: "https://todaystab.com/apple-touch-icon.png" },
    });
  });

  it("adds TODAYSTAB to the card statement of one-time payments", () => {
    expect(ONE_TIME_PAYMENT_DATA).toEqual({
      statement_descriptor_suffix: "TODAYSTAB",
    });
    // Stripe allows at most 22 characters in the suffix.
    expect(ONE_TIME_PAYMENT_DATA.statement_descriptor_suffix.length).toBeLessThanOrEqual(22);
  });
});
