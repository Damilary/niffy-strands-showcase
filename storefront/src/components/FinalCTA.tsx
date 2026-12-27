import Link from 'next/link';
import { buildWhatsAppHref, getGeneralOrderMessage } from "@/lib/whatsapp";

export default function FinalCTA() {
  return (
    <section className="bg-foreground py-14 text-white sm:py-16">
      <div className="site-shell">
        <div className="grid gap-7 rounded-[32px] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Style match on WhatsApp</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-5xl sm:leading-none">
              Ready to choose the unit that actually suits you?
          </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/75">
              Tell us your budget, occasion, and preferred finish. We will recommend the best texture before payment.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href={buildWhatsAppHref(getGeneralOrderMessage())}
              className="inline-flex justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.25)] transition hover:brightness-105"
            >
              Order on WhatsApp
            </Link>
            <Link
              href="/catalog"
              className="inline-flex justify-center rounded-full border border-white/15 px-8 py-4 text-sm font-bold text-white/85 transition hover:bg-white/5"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
