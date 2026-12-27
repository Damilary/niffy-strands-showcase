"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function CategoryClarity() {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const collections = [
    {
      name: "Campus Soft",
      desc: "Effortless bobs & closures.",
      slug: "campus-soft",
      image: "/images/products/everyday-closure-unit/hero.jpg",
    },
    {
      name: "Corporate Soft",
      desc: "Polished bone straight units.",
      slug: "corporate-soft",
      image: "/images/products/signature-bone-straight/hero.jpg",
    },
    {
      name: "Weekend Luxury",
      desc: "Deep waves & vacation curls.",
      slug: "weekend-luxury",
      image: "/images/products/luxury-deep-wave/hero.jpg",
    },
    {
      name: "Revive & Maintain",
      desc: "Revamps, color & care.",
      slug: "revamp",
      image: "/images/revamp-results.png",
      href: "/services#revamp",
    }
  ];

  const scrollTo = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const target = rail.children[index] as HTMLElement | undefined;
    if (!target) return;
    rail.scrollTo({
      left: target.offsetLeft - 24,
      behavior: 'smooth',
    });
    setActive(index);
  };

  const next = () => scrollTo((active + 1) % collections.length);
  const prev = () => scrollTo((active - 1 + collections.length) % collections.length);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (window.innerWidth >= 768) return;
      setActive((current) => {
        const nextIndex = (current + 1) % collections.length;
        const rail = railRef.current;
        const target = rail?.children[nextIndex] as HTMLElement | undefined;
        if (rail && target) {
          rail.scrollTo({ left: target.offsetLeft - 24, behavior: 'smooth' });
        }
        return nextIndex;
      });
    }, 5200);

    return () => window.clearInterval(timer);
  }, [collections.length]);

  return (
    <section className="bg-background py-14 sm:py-18">
      <div className="site-shell">
        <div className="mb-7 flex items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Shop by mood</p>
            <h2 className="mt-2 font-serif text-4xl leading-none text-foreground sm:text-5xl">
              Choose your soft-life lane.
            </h2>
          </div>
          <Link 
            href="/catalog" 
            className="hidden shrink-0 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-white transition hover:bg-primary sm:inline-flex"
          >
            Full catalog
            <svg className="ml-2 size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        <div className="relative">
        <div
          ref={railRef}
          className="no-scrollbar -mx-2 flex snap-x gap-4 overflow-x-auto px-2 pb-3 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0"
        >
          {collections.map((col) => (
            <Link 
              key={col.slug}
              href={col.href ?? `/catalog?category=${col.slug}`}
              className="group relative aspect-[4/5] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[28px] bg-white shadow-[0_18px_45px_rgba(45,32,37,0.08)] sm:w-[18rem] md:w-auto"
            >
              <Image 
                src={col.image} 
                alt={col.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2025]/75 via-transparent to-transparent opacity-75 transition-opacity group-hover:opacity-90" />
              <div className="absolute inset-x-5 bottom-5">
                <h3 className="font-serif text-2xl leading-none text-white">{col.name}</h3>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.13em] text-white/80">{col.desc}</p>
              </div>
            </Link>
          ))}
        </div>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-1 md:hidden">
            <button
              type="button"
              onClick={prev}
              className="pointer-events-auto grid size-10 place-items-center rounded-full bg-white/90 text-foreground shadow-lg"
              aria-label="Previous collection"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="pointer-events-auto grid size-10 place-items-center rounded-full bg-white/90 text-foreground shadow-lg"
              aria-label="Next collection"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <Link
          href="/catalog"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-4 text-sm font-bold text-white sm:hidden"
        >
          Shop full catalog
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
