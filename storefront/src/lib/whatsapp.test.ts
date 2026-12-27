import { describe, expect, it } from "vitest";

import { buildOrderMessage, buildWhatsAppHref, getIleyaCampaignMessage } from "./whatsapp";

describe("buildWhatsAppHref", () => {
  it("creates a wa.me link with an encoded message", () => {
    const href = buildWhatsAppHref("Hi Love! 💗 I want the Signature Bone Straight.");

    expect(href).toContain("https://wa.me/234");
    expect(href).toContain(encodeURIComponent("Hi Love! 💗 I want the Signature Bone Straight."));
  });

  it("allows an override phone number when needed", () => {
    const href = buildWhatsAppHref("Hello", "2340000000000");

    expect(href).toBe("https://wa.me/2340000000000?text=Hello");
  });

  it("builds product order messages with selected options and verification", () => {
    const message = buildOrderMessage({
      productName: "Signature Bone Straight",
      selectedLength: '18"',
      addOns: ["Strand Care Kit (₦5,000)"],
    });

    expect(message).toContain("Product: Signature Bone Straight");
    expect(message).toContain('Length: 18"');
    expect(message).toContain("Add-ons: Strand Care Kit");
    expect(message).toContain("Verification Ref:");
  });

  it("adds campaign context to order messages", () => {
    const message = buildOrderMessage({
      productName: "Luxury Deep Wave",
      campaign: "Ileya Soft Life 20",
    });

    expect(message).toContain("Campaign: Ileya Soft Life 20");
    expect(message).toContain("Verification Ref:");
  });

  it("creates the Ileya campaign message for link-in-bio traffic", () => {
    const message = getIleyaCampaignMessage();

    expect(message).toContain("Ileya soft-life offer");
    expect(message).toContain("Campaign: Ileya Soft Life 20");
  });
});
