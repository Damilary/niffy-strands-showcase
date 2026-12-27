const DEFAULT_WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2340000000000";

export function buildWhatsAppHref(message: string, phone = DEFAULT_WHATSAPP_NUMBER) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getWaitlistMessage() {
  return "Hi Love! 💗 I'd like to join the Niffy Club waitlist and hear about early access drops.";
}

export function getGeneralOrderMessage() {
  return "Hi Love! 💗 I'm ready to shop with Niffy Strands. Please help me choose the best unit for the soft look I want.";
}

export function getIleyaCampaignMessage() {
  return [
    "Hi Love! 💗 I saw the Ileya soft-life offer on the Niffy Strands site.",
    "I want to shop and ask about the 20% off before I choose my unit.",
    "",
    "Campaign: Ileya Soft Life 20",
  ].join("\n");
}

/**
 * Generate a simple Proof of Intent (PoI) hash to prevent ghost orders.
 * This is a deterministic hash of the order details + a salt.
 */
function generatePoI(content: string) {
  const salt = process.env.NEXT_PUBLIC_POI_SALT || "niffy-luxury-2026";
  let hash = 0;
  const str = content + salt;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36).toUpperCase();
}

/**
 * Build a WhatsApp message that captures customer intent:
 * - Selected product
 * - Selected add-ons (packaging tier, install service, etc.)
 * - Any services they want bundled
 */
export function buildOrderMessage({
  productName,
  selectedLength,
  packagingTier,
  addOns,
  installService,
  campaign,
}: {
  productName: string;
  selectedLength?: string;
  packagingTier?: "Daily Glow" | "Luxe Muse" | "Signature Icon";
  addOns?: string[];
  installService?: boolean;
  campaign?: string;
}) {
  let msg = `Hi Love! 💗 I'd like to order:\n\n`;
  msg += `🧵 Product: ${productName}\n`;
  if (selectedLength) msg += `📏 Length: ${selectedLength}\n`;
  if (packagingTier) msg += `🎁 Packaging: ${packagingTier}\n`;
  if (addOns && addOns.length > 0) msg += `✨ Add-ons: ${addOns.join(", ")}\n`;
  if (installService) msg += `💇‍♀️ Professional Install: Yes\n`;
  if (campaign) msg += `🏷️ Campaign: ${campaign}\n`;
  
  const poi = generatePoI(msg);
  msg += `\nVerification Ref: ${poi}\n`;
  msg += `\nPlease confirm availability and total. Thank you! 🙏`;
  return msg;
}
