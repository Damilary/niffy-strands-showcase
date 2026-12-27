import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  MessageCircle,
  RefreshCw,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";

import products from "@/content/products.json";
import {
  buildWhatsAppHref,
  getGeneralOrderMessage,
  getIleyaCampaignMessage,
} from "@/lib/whatsapp";
import { getPrimaryFollowHref } from "@/lib/socials";

export const metadata: Metadata = {
  title: "Start Here | Niffy Strands",
  description: "Shop Niffy Strands, order on WhatsApp, browse best sellers, book revamp, and follow the brand.",
};

const bestSellers = products.filter((product) => product.featured).slice(0, 3);

const socialLinks = [
  { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "#", icon: Camera, color: "text-[#E4405F]" },
  { label: "Telegram", href: process.env.NEXT_PUBLIC_TELEGRAM_URL || "#", icon: Send, color: "text-[#229ED9]" },
  { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "#", icon: UsersRound, color: "text-[#1877F2]" },
];

const actionLinks = [
  {
    label: "Shop full catalog",
    body: "Wigs, bundles, textures, and length options.",
    href: "/catalog",
    icon: ShoppingBag,
  },
  {
    label: "Book a revamp",
    body: "Wash, detangle, restyle, color, or customize.",
    href: "/services#revamp",
    icon: RefreshCw,
  },
  {
    label: "See real proof",
    body: "What buyers remember after delivery.",
    href: "/#proof",
    icon: Star,
  },
];

export default function StartPage() {
  const followHref = getPrimaryFollowHref();

  return (
    <main className="min-h-screen bg-[#fff8fa] pt-28">
      <section className="site-shell pb-14">
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-[34px] border border-primary/15 bg-white shadow-[0_24px_70px_rgba(45,32,37,0.10)]">
            <div className="relative min-h-[310px] overflow-hidden bg-muted sm:min-h-[420px]">
              <Image
                src="/images/hero-v4.png"
                alt="Niffy Strands soft hair look"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 48rem"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2025]/78 via-[#2D2025]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  <span className="size-2 rounded-full bg-primary" />
                  Ileya soft-life prep
                </div>
                <h1 className="max-w-xl font-serif text-5xl leading-[0.92] sm:text-6xl">
                  Choose the hair before the rush.
                </h1>
                <p className="mt-4 max-w-md text-sm font-semibold leading-6 text-white/88 sm:text-base">
                  Browse the looks, then let WhatsApp confirm your length, delivery timing, and the Ileya offer before payment.
                </p>
              </div>
            </div>

            <div className="grid gap-3 p-5 sm:p-6">
              <Link
                href={buildWhatsAppHref(getIleyaCampaignMessage())}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.24)] transition hover:brightness-105"
              >
                Ask for the Ileya offer
                <MessageCircle className="ml-2 size-4" />
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-4 text-sm font-bold text-foreground transition hover:border-primary/30 hover:text-primary"
              >
                Browse catalog
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-foreground/75">
            {["Lagos pickup", "Nationwide delivery", "Care after install"].map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-white px-3 py-3">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Best sellers</p>
                <h2 className="mt-2 font-serif text-3xl leading-none text-foreground">Start with the looks buyers ask for.</h2>
              </div>
              <Link href="/catalog" className="hidden text-sm font-bold text-primary sm:inline-flex">
                View all
              </Link>
            </div>

            <div className="mt-5 grid gap-3">
              {bestSellers.map((product) => (
                <Link
                  key={product.slug}
                  href={`/catalog/${product.slug}`}
                  className="grid grid-cols-[6rem_1fr_auto] items-center gap-4 rounded-[24px] border border-border bg-white p-3 transition hover:border-primary/30"
                >
                  <div className="relative aspect-square overflow-hidden rounded-[18px] bg-muted">
                    <Image
                      src={product.images[0]}
                      alt={product.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">{product.texture}</p>
                    <h3 className="mt-1 truncate font-serif text-2xl leading-tight text-foreground">{product.title}</h3>
                    <p className="font-price mt-1 text-xs font-bold text-muted-foreground">From {product.priceRange.split(" - ")[0]}</p>
                  </div>
                  <ArrowRight className="size-5 text-primary" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {actionLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-4 rounded-[24px] border border-border bg-white p-4 transition hover:border-primary/30"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rose-soft text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-foreground">{item.label}</span>
                    <span className="mt-1 block text-sm leading-5 text-muted-foreground">{item.body}</span>
                  </span>
                  <ArrowRight className="size-5 text-muted-foreground" />
                </Link>
              );
            })}
          </div>

          <div className="mt-8 rounded-[30px] bg-foreground p-6 text-white">
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-primary">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E9A7BA]">Follow Niffy</p>
                <h2 className="mt-2 font-serif text-3xl leading-none">See drops, installs, and care content first.</h2>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Follow the brand for new units, customer installs, and the next soft-life release before it gets reposted everywhere.
                </p>
              </div>
            </div>
            <a
              href={followHref}
              target={followHref.startsWith("http") ? "_blank" : undefined}
              rel={followHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-bold text-foreground"
            >
              Follow us
            </a>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href === "#" ? undefined : "_blank"}
                  rel={social.href === "#" ? undefined : "noopener noreferrer"}
                  className="grid place-items-center gap-2 rounded-2xl border border-border bg-white px-3 py-4 text-xs font-bold text-foreground"
                >
                  <Icon className={`size-5 ${social.color}`} />
                  {social.label}
                </a>
              );
            })}
          </div>

          <Link
            href={buildWhatsAppHref(getGeneralOrderMessage())}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-primary/20 bg-white px-6 py-4 text-sm font-bold text-primary"
          >
            Need help choosing? Chat with Niffy
          </Link>
        </div>
      </section>
    </main>
  );
}
