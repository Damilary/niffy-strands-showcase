import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProductCard from "./ProductCard";
import { getProducts } from "@/lib/catalog";

const products = getProducts();

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="bg-white py-14 sm:py-18">
      <div className="site-shell">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="rounded-[32px] bg-gradient-to-b from-rose-soft via-foreground/95 to-foreground p-7 text-white lg:sticky lg:top-28">
            <p className="inline-flex rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Best sellers</p>
            <h2 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">
              Hair that already has attention.
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Start with the textures customers request most. We will confirm length, lace, and delivery timing on WhatsApp.
            </p>
            <Link
              href="/catalog"
              className="ml-auto mt-6 flex w-fit items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-foreground transition hover:bg-rose-soft"
            >
              Explore your look
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
