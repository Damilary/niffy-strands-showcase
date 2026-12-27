"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

import { buildWhatsAppHref, getIleyaCampaignMessage } from "@/lib/whatsapp";

export default function IleyaOfferBar() {
  const pathname = usePathname();

  if (pathname === "/start" || pathname === "/links") {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 sm:bottom-auto sm:top-[5.75rem]">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-full border border-primary/20 bg-white/92 px-4 py-3 text-foreground shadow-[0_18px_45px_rgba(45,32,37,0.12)] backdrop-blur-xl sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-rose-soft text-primary">
            <Sparkles className="size-4" />
          </span>
          <p className="truncate text-xs font-bold sm:text-sm">
            Ileya soft-life prep: ask about 20% off before your length goes.
          </p>
        </div>
        <Link
          href={buildWhatsAppHref(getIleyaCampaignMessage())}
          className="inline-flex shrink-0 items-center rounded-full bg-primary px-4 py-2 text-[11px] font-bold text-white transition hover:brightness-105"
        >
          Claim
          <ArrowRight className="ml-1.5 size-3.5" />
        </Link>
      </div>
    </div>
  );
}
