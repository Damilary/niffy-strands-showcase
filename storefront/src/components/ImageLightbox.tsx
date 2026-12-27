"use client";

import { useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

interface ImageLightboxProps {
  images: string[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({ images, initialIndex, isOpen, onClose }: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Reset index only when the lightbox transitions from closed to open
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!images?.length) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images]);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!images?.length) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowRight") handleNext();
    if (e.key === "ArrowLeft") handlePrev();
  }, [onClose, handleNext, handlePrev]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const content = (
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center overflow-hidden"
      style={{ isolation: 'isolate' }}
      onClick={onClose}
    >
      {/* Opaque Backdrop - Absolute black to prevent bleed-through */}
      <div className="absolute inset-0 bg-[#000000] animate-fade-in" />
      {/* Subtle glass effect */}
      <div className="absolute inset-0 backdrop-blur-3xl opacity-40 pointer-events-none" />

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 md:p-12">
        {/* Top Bar */}
        <div className="flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 backdrop-blur-md border border-white/5">
              <span>{currentIndex + 1}</span>
              <span className="opacity-30">/</span>
              <span>{images?.length || 0}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20 hover:scale-110 border border-white/10"
            aria-label="Close preview"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <div className="flex items-center justify-between pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 px-6 md:px-12">
            <button
              onClick={handlePrev}
              className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-110 border border-white/10"
              aria-label="Previous image"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-110 border border-white/10"
              aria-label="Next image"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Bottom Bar with Thumbnails */}
        <div className="flex flex-col items-center gap-6">
          {images.length > 1 && (
            <div className="pointer-events-auto flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide max-w-full">
              {images.map((image, index) => (
                <button
                  key={image}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(index);
                  }}
                  className={`relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                    currentIndex === index ? "border-primary scale-110 shadow-[0_0_20px_rgba(198,61,104,0.4)]" : "border-white/20 opacity-40 hover:opacity-100 hover:border-white/40"
                  }`}
                >
                  <Image src={image} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
            Esc to close · Arrows to navigate
          </p>
        </div>
      </div>

      {/* Main Image Container */}
      <div
        className="relative z-10 h-full w-full flex items-center justify-center p-4 md:p-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-full w-full animate-scale-in">
          {images && images[currentIndex] && (
            <Image
              src={images[currentIndex]}
              alt={`Preview ${currentIndex + 1}`}
              fill
              className="object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
              priority
              sizes="90vw"
            />
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
