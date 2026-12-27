"use client";

import { useState } from "react";
import Image from "next/image";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import TrustSection from "@/components/TrustSection";
import ProductTruth from "@/components/ProductTruth";
import CategoryClarity from "@/components/CategoryClarity";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import FinalCTA from "@/components/FinalCTA";
import ImageLightbox from "@/components/ImageLightbox";
import Link from "next/link";
import FounderNote from "@/components/FounderNote";

export default function Home() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <main className="min-h-screen relative bg-background">
      {/* 1. Premium Promise */}
      <Hero />
      
      {/* 2. Product Truth */}
      <ProductTruth />

      {/* 3. Mood-Led Collections */}
      <CategoryClarity />
      
      {/* 4. The Signature Curation */}
      <FeaturedProducts />
      
      {/* 5. Trust Infrastructure */}
      <TrustSection />

      {/* 6. The Longevity Standard (Revamp) */}
      <section className="bg-white py-12 sm:py-16">
        <div className="site-shell">
          <div className="grid gap-6 rounded-[34px] bg-rose-soft p-5 md:grid-cols-[0.9fr_1.1fr] md:items-center md:p-7">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Refresh your favorite unit</p>
              <h2 className="mt-3 font-serif text-4xl leading-none text-foreground sm:text-5xl">
                Don&apos;t replace a unit that can be revived.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Wash, detangle, condition, restyle, customize, or color your favorite unit so it keeps serving soft luxury.
              </p>
              <Link
                href="/services#revamp"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-4 text-sm font-bold text-white transition hover:bg-primary"
              >
                Book a Revamp
                <svg className="ml-2 size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
            <div 
              className="group relative aspect-[16/11] cursor-pointer overflow-hidden rounded-[28px] bg-white shadow-[0_22px_55px_rgba(45,32,37,0.12)]"
              onClick={() => setLightbox({ src: "/images/revamp-results.png", alt: "Niffy Strands Wig Revamp Before and After" })}
            >
              <Image
                src="/images/revamp-results.png"
                alt="Niffy Strands Wig Revamp Before and After"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                <div className="rounded-full bg-white/90 p-3 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                  <svg className="size-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Founder Authority */}
      <FounderNote />

      {/* 8. Proof System - Carousel */}
      <TestimonialCarousel />

      {/* 9. Final Outreach */}
      <FinalCTA />

      {/* Image Lightbox */}
      {lightbox && (
        <ImageLightbox
          images={[lightbox.src]}
          initialIndex={0}
          isOpen={!!lightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </main>
  );
}
