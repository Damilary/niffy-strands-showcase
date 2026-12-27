"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Eye, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import type { Product } from "@/lib/catalog";
import { buildOrderMessage, buildWhatsAppHref } from "@/lib/whatsapp";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedLength, setSelectedLength] = useState(product.lengths[0]);

  const orderHref = buildWhatsAppHref(buildOrderMessage({ productName: product.title }));
  const quickOrderHref = buildWhatsAppHref(
    buildOrderMessage({
      productName: product.title,
      selectedLength,
    })
  );

  const showNextImage = () => setActiveImage((current) => (current + 1) % product.images.length);
  const showPrevImage = () => setActiveImage((current) => (current - 1 + product.images.length) % product.images.length);
  const selectedSummary = `${selectedLength} ${product.title}`;

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-white shadow-[0_18px_45px_rgba(45,32,37,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(45,32,37,0.10)]">
        <div className="relative aspect-[1/1.08] overflow-hidden bg-muted">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-700 ease-[var(--ease-luxury)] group-hover:scale-[1.04]"
          />
          <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
            <div className="hidden items-center gap-2 rounded-full bg-white/92 px-3 py-2 shadow-sm backdrop-blur-md sm:flex">
              <span className="size-2 rounded-full bg-primary" />
              <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-foreground">
                {product.salesCount || "10+"} Verified Installs
              </span>
            </div>
            <div className="grid size-10 place-items-center rounded-full bg-white/92 text-[10px] font-black text-primary shadow-sm backdrop-blur-md sm:hidden">
              {product.salesCount || "10+"}
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
              {product.texture}
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-foreground">
              {product.title}
            </h3>
            <p className="mt-2 hidden text-sm leading-6 text-muted-foreground line-clamp-2 sm:block">
              {product.description}
            </p>
          </div>

          <div className="mt-auto border-t border-border pt-4">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">From</p>
              <p className="font-price text-lg font-black tracking-tight text-foreground">{product.priceRange.split(" - ")[0]}</p>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  setActiveImage(0);
                  setSelectedLength(product.lengths[0]);
                  setIsQuickViewOpen(true);
                }}
                aria-label={`Quick view ${product.title}`}
                className="inline-flex items-center justify-center rounded-full border border-border bg-white px-3 py-3 text-[11px] font-bold text-foreground transition hover:border-primary/30 hover:text-primary active:scale-95"
              >
                <Eye className="mr-1.5 size-3.5" />
                Quick view
              </button>
              <Link
                href={`/catalog/${product.slug}`}
                aria-label={`Open full details for ${product.title}`}
                className="inline-flex items-center justify-center rounded-full border border-border bg-white px-3 py-3 text-[11px] font-bold text-foreground transition hover:border-primary/30 hover:text-primary active:scale-95"
              >
                Full details
              </Link>
              <Link
                href={orderHref}
                aria-label={`Order ${product.title} on WhatsApp`}
                className="inline-flex items-center justify-center rounded-full bg-primary px-3 py-3 text-[11px] font-bold text-white transition-all hover:brightness-105 active:scale-95"
              >
                Order
                <ShoppingBag className="ml-1.5 size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {isQuickViewOpen ? (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#2D2025]/45 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label={`${product.title} quick order`}>
          <div className="mx-auto flex h-full w-full max-w-4xl items-end sm:items-center">
            <div className="w-full sm:hidden">
              <div className="max-h-[92vh] overflow-hidden rounded-[30px] bg-white shadow-[0_30px_90px_rgba(45,32,37,0.25)]">
                <div className="relative aspect-[4/4.5] bg-muted">
                  <Image
                    src={product.images[activeImage]}
                    alt={`${product.title} preview ${activeImage + 1}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/92 px-4 py-2 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                      {product.salesCount || "10+"} Verified Installs
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsQuickViewOpen(false)}
                    className="absolute right-4 top-4 grid z-20 size-11 place-items-center rounded-full bg-white/92 text-foreground shadow-sm"
                    aria-label="Close quick view"
                  >
                    <X className="size-5" />
                  </button>
                  {product.images.length > 1 ? (
                    <>
                      <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between z-10">
                        <button
                          type="button"
                          onClick={showPrevImage}
                          className="grid size-10 place-items-center rounded-full bg-white/92 text-foreground shadow-sm"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="size-5" />
                        </button>
                        <button
                          type="button"
                          onClick={showNextImage}
                          className="grid size-10 place-items-center rounded-full bg-white/92 text-foreground shadow-sm"
                          aria-label="Next image"
                        >
                          <ChevronRight className="size-5" />
                        </button>
                      </div>
                      <div className="absolute bottom-4 right-4 rounded-full bg-[#2D2025]/55 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                        {activeImage + 1} / {product.images.length}
                      </div>
                    </>
                  ) : null}
                </div>

                <div className="max-h-[48vh] overflow-y-auto p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">{product.texture}</p>
                  <h3 className="mt-2 font-serif text-[2rem] leading-[0.95] text-foreground">{product.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{product.description}</p>

                  <div className="mt-5 rounded-3xl bg-rose-soft p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Starting from</p>
                    <p className="font-price mt-1 text-2xl font-black text-foreground">{product.priceRange.split(" - ")[0]}</p>
                    <p className="mt-2 text-xs font-semibold text-muted-foreground">
                      Choose a length below. We confirm live stock on WhatsApp before payment.
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Length</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.lengths.map((length) => (
                        <button
                          key={length}
                          type="button"
                          onClick={() => setSelectedLength(length)}
                          className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                            selectedLength === length
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-white text-foreground"
                          }`}
                        >
                          {length}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-3xl border border-border bg-background p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Your selection</p>
                    <p className="mt-2 font-serif text-2xl leading-tight text-foreground">{selectedSummary}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      This exact length will be carried into WhatsApp so the order starts with less back and forth.
                    </p>
                  </div>

                  {product.proofSnippet ? (
                    <div className="mt-5 rounded-3xl border border-border bg-white p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Why buyers choose it</p>
                      <p className="mt-2 text-sm leading-6 text-foreground">{product.proofSnippet}</p>
                    </div>
                  ) : null}

                  <div className="mt-6 grid gap-3">
                    <Link
                      href={quickOrderHref}
                      className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.22)]"
                    >
                      Order this look
                      <ShoppingBag className="ml-2 size-4" />
                    </Link>
                    <Link
                      href={`/catalog/${product.slug}`}
                      className="inline-flex items-center justify-center rounded-full border border-border bg-white px-6 py-4 text-sm font-bold text-foreground"
                    >
                      Full details
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden max-h-[92vh] w-full overflow-hidden rounded-[30px] bg-white shadow-[0_30px_90px_rgba(45,32,37,0.25)] sm:grid sm:grid-cols-[0.95fr_1.05fr]">
              <div className="relative min-h-[560px] bg-muted">
                <Image
                  src={product.images[activeImage]}
                  alt={`${product.title} preview ${activeImage + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute left-4 top-4 rounded-full bg-white/92 px-4 py-2 shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                    {product.salesCount || "10+"} Verified Installs
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQuickViewOpen(false)}
                  className="absolute right-4 top-4 grid z-20 size-11 place-items-center rounded-full bg-white/90 text-foreground shadow-sm transition hover:scale-110"
                  aria-label="Close quick view"
                >
                  <X className="size-5" />
                </button>
                {product.images.length > 1 && (
                  <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between z-10">
                    <button
                      type="button"
                      onClick={showPrevImage}
                      className="grid size-10 place-items-center rounded-full bg-white/90 text-foreground shadow-sm transition hover:scale-110"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNextImage}
                      className="grid size-10 place-items-center rounded-full bg-white/90 text-foreground shadow-sm transition hover:scale-110"
                      aria-label="Next image"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </div>
                )}
                <div className="absolute inset-x-4 bottom-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide z-10">
                  {product.images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={`relative h-16 w-12 flex-shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        activeImage === index ? "border-primary scale-105 shadow-lg" : "border-white/40 opacity-70"
                      }`}
                      aria-label={`Show image ${index + 1}`}
                    >
                      <Image src={image} alt="" fill className="object-cover" sizes="50px" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-y-auto p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">{product.texture}</p>
                <h3 className="mt-2 font-serif text-4xl leading-none text-foreground">{product.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{product.description}</p>

                <div className="mt-5 rounded-3xl bg-rose-soft p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Starting from</p>
                  <p className="font-price mt-1 text-2xl font-black text-foreground">{product.priceRange.split(" - ")[0]}</p>
                  <p className="mt-2 text-xs font-semibold text-muted-foreground">Choose a length below. We confirm live stock on WhatsApp before payment.</p>
                </div>

                <div className="mt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Length</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.lengths.map((length) => (
                      <button
                        key={length}
                        type="button"
                        onClick={() => setSelectedLength(length)}
                        className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                          selectedLength === length
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-white text-foreground"
                        }`}
                      >
                        {length}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border border-border bg-background p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Your selection</p>
                  <p className="mt-2 font-serif text-2xl leading-tight text-foreground">{selectedSummary}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    This exact length will be carried into WhatsApp so the order starts with less back and forth.
                  </p>
                </div>

                <div className="mt-6 flex gap-3">
                  <Link
                    href={quickOrderHref}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.22)]"
                  >
                    Order this look
                    <ShoppingBag className="ml-2 size-4" />
                  </Link>
                  <Link
                    href={`/catalog/${product.slug}`}
                    className="inline-flex flex-1 items-center justify-center rounded-full border border-border bg-white px-6 py-4 text-sm font-bold text-foreground"
                  >
                    Full details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
