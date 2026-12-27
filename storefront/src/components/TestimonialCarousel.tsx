"use client";

import { useState, useEffect, useCallback } from "react";
import testimonials from "@/content/testimonials.json";

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const total = testimonials.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  // Pause on hover
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  const getIndex = (offset: number) => (current + offset + total) % total;

  return (
    <section id="proof" className="overflow-hidden bg-white py-14 sm:py-18">
      <div className="site-shell">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Real proof</p>
            <h2 className="mt-2 font-serif text-4xl leading-none text-foreground sm:text-5xl">
              What buyers remember.
          </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            The goal is not just pretty hair. It is confidence before payment, delivery clarity, and support after install.
          </p>
        </div>

        <div 
          className="relative mx-auto max-w-4xl"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative h-[300px] sm:h-[250px]">
            {[-1, 0, 1].map((offset) => {
              const idx = getIndex(offset);
              const t = testimonials[idx];
              const isCenter = offset === 0;
              
              return (
                <div
                  key={`${t.id}-${offset}`}
                  className="absolute left-1/2 top-0 w-[84%] transition-all duration-700 ease-out sm:w-[58%]"
                  style={{
                    transform: `translateX(calc(-50% + ${offset * 105}%)) scale(${isCenter ? 1 : 0.85})`,
                    opacity: isCenter ? 1 : 0.85,
                    zIndex: isCenter ? 10 : 5,
                    filter: isCenter ? "none" : "blur(2px)",
                  }}
                >
                  <div className={`rounded-[30px] border bg-background p-6 transition-all duration-500 sm:p-8 ${
                    isCenter ? "border-primary/20 shadow-[0_18px_45px_rgba(45,32,37,0.08)]" : "border-border"
                  }`}>
                    <div className="mb-5 flex gap-1.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="size-3 fill-current text-primary" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    <p className="mb-6 font-serif text-lg italic leading-7 text-foreground line-clamp-3 sm:text-xl">
                      &quot;{t.quote}&quot;
                    </p>

                    <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
                      <div>
                        <p className="font-serif text-lg text-foreground">{t.customerName}</p>
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{t.location}</p>
                      </div>
                      <div className="rounded-full bg-primary/10 px-3 py-1.5 text-right text-[9px] font-bold uppercase tracking-wide text-primary">
                        {t.proof}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-white text-muted-foreground shadow-sm transition-all hover:border-primary/30 hover:text-primary"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="group p-2"
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  <div className={`transition-all duration-300 rounded-full h-2.5 ${
                    i === current
                      ? "w-7 bg-primary"
                      : "w-2.5 bg-primary/20 group-hover:bg-primary/40"
                  }`} />
                </button>
              ))}
            </div>

            <button
              onClick={next}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-white text-muted-foreground shadow-sm transition-all hover:border-primary/30 hover:text-primary"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
