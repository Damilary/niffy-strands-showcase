"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { buildWhatsAppHref, getGeneralOrderMessage, getIleyaCampaignMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const slides = [
  {
    label: "Ready-to-wear units",
    title: "Soft hair, chosen for your real life.",
    body: "Shop polished wigs and bundles with human WhatsApp guidance before you pay.",
    image: "/images/hero-v4.png",
    href: buildWhatsAppHref(getGeneralOrderMessage()),
    cta: "Start on WhatsApp",
  },
  {
    label: "Ileya soft-life prep",
    title: "Get your Eid hair sorted before the rush.",
    body: "Shop through the site and ask about 20% off on WhatsApp while popular lengths are still available.",
    image: "/images/products/luxury-deep-wave/support.jpg",
    href: buildWhatsAppHref(getIleyaCampaignMessage()),
    cta: "Claim Ileya offer",
  },
  {
    label: "Best seller",
    title: "Bone straight that stays full to the ends.",
    body: "For campus, work, and soft-glam weekends where the hair has to look expensive.",
    image: "/images/products/signature-bone-straight/hero.jpg",
    href: "/catalog/signature-bone-straight",
    cta: "View the unit",
  },
  {
    label: "After-sale care",
    title: "Keep your favorite unit looking new.",
    body: "Book revamps, customization, color, and maintenance when your unit needs a reset.",
    image: "/images/revamp-results.png",
    href: "/services#revamp",
    cta: "Book revamp",
  },
];

const SLIDE_DURATION = 6500;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const slide = slides[active];

  const showNext = () => setActive((current) => (current + 1) % slides.length);
  const showPrev = () => setActive((current) => (current - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (isPaused) return;

    const slideTimer = window.setTimeout(() => {
      showNext();
    }, SLIDE_DURATION);

    return () => {
      window.clearTimeout(slideTimer);
    };
  }, [active, isPaused]);

  const handleTouchEnd = (clientX: number) => {
    if (touchStart === null) return;
    const delta = touchStart - clientX;

    if (Math.abs(delta) > 40) {
      if (delta > 0) showNext();
      else showPrev();
    }

    setTouchStart(null);
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-[#fff8fa] pt-28 sm:pt-32"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="site-shell grid min-h-[calc(100svh-7rem)] items-center gap-8 pb-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:pb-12">
        <div className="relative z-10 max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-primary shadow-sm">
            <span className="size-2 rounded-full bg-primary" />
            {slide.label}
          </div>
          <h1 className="font-serif text-[2.75rem] leading-[0.95] text-foreground sm:text-6xl lg:text-7xl">
            {slide.title}
          </h1>
          <p className="mt-5 max-w-lg text-base font-medium leading-7 text-muted-foreground sm:text-lg">
            {slide.body}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={slide.href}
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.24)] transition hover:brightness-105"
            >
              {slide.cta}
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link
              href="/catalog"
              className={cn(
                "inline-flex items-center justify-center rounded-full border border-border bg-white px-7 py-4 text-sm font-bold text-foreground transition hover:border-primary/30 hover:text-primary"
              )}
            >
              Shop catalog
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-foreground/75">
            {["Lagos pickup", "Nationwide delivery", "Care after install"].map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-white/80 px-3 py-3">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div
            className="relative h-[330px] overflow-hidden rounded-[2rem] bg-muted shadow-[0_30px_80px_rgba(45,32,37,0.13)] sm:h-[480px] lg:h-[620px] lg:rounded-[3rem]"
            onTouchStart={(event) => setTouchStart(event.changedTouches[0].clientX)}
            onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
          >
            <Image
              key={slide.image}
              src={slide.image}
              alt={slide.title}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center animate-fade-in"
              priority
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={showPrev}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-white text-foreground transition hover:border-primary/30 hover:text-primary active:scale-95"
              aria-label="Previous hero slide"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-primary/10">
              <div
                key={active}
                className={cn("h-full rounded-full bg-primary", !isPaused && "animate-[niffy-slide-progress_6.5s_linear_forwards]")}
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-white text-foreground transition hover:border-primary/30 hover:text-primary active:scale-95"
              aria-label="Next hero slide"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
