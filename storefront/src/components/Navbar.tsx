"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { UserRound } from "lucide-react";
import { buildWhatsAppHref, getGeneralOrderMessage } from "@/lib/whatsapp";
import { getPrimaryFollowHref } from "@/lib/socials";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const followHref = getPrimaryFollowHref();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto mt-4 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-7xl">
        <div
          className={`rounded-full border transition-all duration-300 ${
            isScrolled
              ? "border-white/60 bg-white/95 py-3 shadow-[0_18px_45px_rgba(45,36,36,0.12)] backdrop-blur-2xl"
              : "border-white/35 bg-white/72 py-4 backdrop-blur-md"
          }`}
        >
          <div className="relative flex items-center justify-between px-4 sm:px-6 md:px-8">
          <Link
            href="/account"
            aria-label="Member account"
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#f0d9e1] bg-white/70 text-primary md:hidden"
          >
            <UserRound className="size-4" />
          </Link>

          <Link href="/" className="group absolute left-1/2 flex -translate-x-1/2 items-center gap-2 py-1.5 md:static md:translate-x-0">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#2D2424] transition-colors group-hover:text-primary">
              Niffy Strands
            </span>
          </Link>

            <div className="hidden items-center gap-5 lg:gap-8 md:flex">
              <Link 
                href="/catalog"
                className={`px-3 py-3 text-[15px] font-medium transition-colors hover:text-primary ${
                  pathname.startsWith("/catalog") ? "text-primary" : "text-[#554848]"
                }`}
              >
                Shop
              </Link>

              <Link 
                href="/services"
                className={`px-3 py-3 text-[15px] font-medium transition-colors hover:text-primary ${
                  pathname.startsWith("/services") ? "text-primary" : "text-[#554848]"
                }`}
              >
                Services
              </Link>

              <Link 
                href="/about"                      
                className={`px-3 py-3 text-[15px] font-medium transition-colors hover:text-primary ${
                  pathname === "/about" ? "text-primary" : "text-neutral-600"
                }`}
              >
                About
              </Link>

              <div className="ml-2 flex items-center gap-3">
                <a
                  href={followHref}
                  target={followHref.startsWith("http") ? "_blank" : undefined}
                  rel={followHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-full border border-neutral-200 px-4 py-3 text-[13px] font-medium text-neutral-600 transition hover:bg-rose-50 cursor-pointer"
                >
                  Follow us
                </a>

                <Link
                  href={buildWhatsAppHref(getGeneralOrderMessage())}
                  className="rounded-full bg-primary px-5 py-[13px] text-[13px] font-semibold text-white transition-all hover:brightness-90 hover:shadow-lg active:scale-95 cursor-pointer"
                >
                  Order Now
                </Link>
              </div>
            </div>

            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d7db] bg-white/75 text-[#2d2424] md:hidden transition-transform active:scale-95 cursor-pointer"
            >
              <span className="sr-only">Toggle menu</span>
              <div className="flex flex-col gap-1.5 items-center justify-center">
                <span className={`block h-0.5 w-5 bg-current transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block h-0.5 w-5 bg-current transition-all ${isOpen ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 w-5 bg-current transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen ? (
          <div className="mt-3 rounded-[30px] border border-[#eadce0] bg-[#fffdfb] p-5 shadow-[0_24px_50px_rgba(45,36,36,0.12)] md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="space-y-2">
              <div className="pb-2 text-[11px] font-bold uppercase tracking-widest text-[#B4A0A5]">Explore</div>
              <Link href="/catalog" onClick={() => setIsOpen(false)} className="block py-4 text-base font-medium text-[#2D2424]">Shop Catalog</Link>
              <Link href="/services" onClick={() => setIsOpen(false)} className="block py-4 text-base font-medium text-[#2D2424]">Our Services</Link>
              <Link href="/about" onClick={() => setIsOpen(false)} className="block py-4 text-base font-medium text-[#2D2424]">About Brand</Link>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={followHref}
                target={followHref.startsWith("http") ? "_blank" : undefined}
                rel={followHref.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-[#dccacf] px-4 py-4 text-center text-sm font-semibold text-[#2d2424] active:bg-[#fff5f7]"
              >
                Follow us
              </a>
              <Link
                href={buildWhatsAppHref(getGeneralOrderMessage())}
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-primary px-4 py-4 text-center text-sm font-semibold text-white shadow-md active:bg-[#b53c5e]"
              >
                Order on WhatsApp
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
