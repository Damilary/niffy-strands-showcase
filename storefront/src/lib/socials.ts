import { buildWhatsAppHref, getGeneralOrderMessage } from "@/lib/whatsapp";

function isUsableUrl(value: string | undefined) {
  return Boolean(value && value !== "#");
}

export function getPrimaryFollowHref() {
  const candidates = [
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    process.env.NEXT_PUBLIC_THREADS_URL,
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    process.env.NEXT_PUBLIC_TELEGRAM_URL,
  ];

  return candidates.find(isUsableUrl) || buildWhatsAppHref(getGeneralOrderMessage());
}
