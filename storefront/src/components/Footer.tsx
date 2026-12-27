import Link from "next/link";
import { AtSign, Camera, MessageCircle, Send, UsersRound } from "lucide-react";
import { buildWhatsAppHref, getGeneralOrderMessage } from "@/lib/whatsapp";
import { getPrimaryFollowHref } from "@/lib/socials";

export default function Footer() {
  const followHref = getPrimaryFollowHref();
  const socials = [
    { label: "WhatsApp", href: buildWhatsAppHref(getGeneralOrderMessage()), icon: MessageCircle, className: "text-[#25D366]" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "#", icon: Camera, className: "text-[#E4405F]" },
    { label: "Telegram", href: process.env.NEXT_PUBLIC_TELEGRAM_URL || "#", icon: Send, className: "text-[#229ED9]" },
    { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "#", icon: UsersRound, className: "text-[#1877F2]" },
    { label: "Threads", href: process.env.NEXT_PUBLIC_THREADS_URL || "#", icon: AtSign, className: "text-foreground" },
  ];

  return (
    <footer className="border-t border-border bg-white py-8">
      <div className="site-shell">
        <div className="grid gap-5 rounded-[30px] bg-background p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="font-serif text-2xl text-foreground">Niffy Strands</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Soft, premium hair for Nigerian women who want guidance before payment and support after delivery.
            </p>
          </div>
          <a
            href={followHref}
            target={followHref.startsWith("http") ? "_blank" : undefined}
            rel={followHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex justify-center rounded-full border border-primary/20 bg-white px-5 py-3 text-sm font-bold text-primary transition hover:bg-rose-soft"
          >
            Follow us
          </a>
        </div>

        <details className="mt-4 rounded-[24px] border border-border bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-foreground">More links and support</summary>
          <div className="mt-5 flex flex-wrap gap-2 border-b border-border pb-5">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition hover:border-primary/30"
                  aria-label={`Follow Niffy Strands on ${social.label}`}
                >
                  <Icon className={`size-4 ${social.className}`} />
                  <span className="hidden sm:inline">{social.label}</span>
                </a>
              );
            })}
          </div>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Collections</p>
              <div className="mt-4 flex flex-col gap-3">
                {['Campus Soft', 'Corporate Soft', 'Weekend Luxury', 'Install Ready'].map((link) => (
                  <Link key={link} href={`/catalog?category=${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm text-muted-foreground hover:text-primary">
                    {link}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Services</p>
              <div className="mt-4 flex flex-col gap-3">
                {[
                  ["Wig Revamp", "/services#revamp"],
                  ["Customization", "/services#custom"],
                  ["Color Bar", "/services#color"],
                ].map(([label, href]) => (
                  <Link key={label} href={href} className="text-sm text-muted-foreground hover:text-primary">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Support</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                <Link href={buildWhatsAppHref(getGeneralOrderMessage())} className="hover:text-primary">
                WhatsApp Help
              </Link>
                <p>Lagos, Nigeria</p>
                <p>5-15m Response</p>
              </div>
            </div>
          </div>
        </details>
        
        <div className="flex flex-col gap-3 px-1 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Niffy Strands.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-primary">Privacy</Link>
            <Link href="/terms" className="hover:text-primary">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
