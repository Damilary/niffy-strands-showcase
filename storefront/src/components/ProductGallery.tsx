"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import ImageLightbox from "./ImageLightbox";

interface ProductGalleryProps {
  images: string[];
  title: string;
  salesCount?: string;
}

export default function ProductGallery({ images, title, salesCount }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () => setActive((current) => (current - 1 + images.length) % images.length);
  const showNext = () => setActive((current) => (current + 1) % images.length);

  return (
    <div className="space-y-4 animate-fade-in">
      <div 
        className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[30px] bg-white shadow-[0_24px_70px_rgba(45,32,37,0.12)]"
        onClick={() => openLightbox(active)}
      >
        <Image 
          src={images[active]} 
          alt={`${title} image ${active + 1}`} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105" 
          priority 
          sizes="(max-width: 1024px) 100vw, 60vw"
        />

        <div className="absolute right-4 top-4 rounded-full bg-white/90 p-3 text-foreground shadow-sm">
          <Expand className="size-4" />
        </div>

        <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white/92 px-4 py-2 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
            {salesCount || "10+"} Verified Installs
          </span>
        </div>

        {images.length > 1 ? (
          <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrev();
              }}
              className="grid size-10 place-items-center rounded-full bg-white/90 text-foreground shadow-sm transition hover:scale-105"
              aria-label="Previous product image"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="grid size-10 place-items-center rounded-full bg-white/90 text-foreground shadow-sm transition hover:scale-105"
              aria-label="Next product image"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        ) : null}

        {images.length > 1 ? (
          <div className="pointer-events-none absolute bottom-4 right-4 z-10 rounded-full bg-[#2D2025]/50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            {active + 1} / {images.length}
          </div>
        ) : null}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {images.map((image, index) => (
            <button 
              key={image} 
              type="button"
              className={`relative h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-2xl border bg-white transition sm:h-28 sm:w-20 ${
                active === index ? "border-primary shadow-[0_10px_28px_rgba(198,61,104,0.15)]" : "border-border"
              }`}
              onClick={() => setActive(index)}
            >
              <Image 
                src={image} 
                alt={`${title} thumbnail ${index + 1}`} 
                fill 
                className="object-cover" 
                sizes="(max-width: 1024px) 50vw, 30vw"
              />
            </button>
          ))}
        </div>
      )}

      {/* Shared Lightbox */}
      <ImageLightbox
        images={images}
        initialIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={closeLightbox}
      />
    </div>
  );
}
