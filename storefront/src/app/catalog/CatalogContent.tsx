"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/lib/catalog";

interface CatalogContentProps {
  initialProducts: Product[];
}

function normalizeCategory(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

export default function CatalogContent({ initialProducts }: CatalogContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categories = ["All", ...Array.from(new Set(initialProducts.map((p) => p.category)))];

  const categoryParam = searchParams.get("category");
  const filter = categoryParam
    ? categories.find(c => normalizeCategory(c) === normalizeCategory(categoryParam)) || "All"
    : "All";
  
  const filteredProducts = filter === "All" 
    ? initialProducts 
    : initialProducts.filter((p) => p.category === filter);

  function handleCategoryChange(category: string) {
    router.push(category === "All" ? "/catalog" : `/catalog?category=${normalizeCategory(category)}`);
  }

  return (
    <>
      <section className="border-b border-border bg-background pt-32 pb-10 sm:pt-40 sm:pb-14">
        <div className="site-shell">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                Shop soft-life units
              </p>
              <h1 className="mt-3 font-serif text-5xl leading-none text-foreground sm:text-6xl">
                Find the unit that fits your real life.
              </h1>
            </div>
            <div className="space-y-5 lg:justify-self-end lg:text-right">
              <p className="max-w-xl text-base leading-7 text-muted-foreground lg:max-w-md">
                Filter by mood, open a quick view, choose your length, and send the order to WhatsApp with the details already attached.
              </p>
              <Link
                href="/services#revamp"
                className="inline-flex items-center rounded-full border border-border bg-white px-5 py-3 text-sm font-bold text-foreground transition hover:border-primary/30 hover:text-primary"
              >
                Need revamp instead?
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-8 flex gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition-all ${
                  filter === cat 
                    ? "border-primary bg-primary text-white shadow-[0_14px_30px_rgba(198,61,104,0.18)]" 
                    : "border-border bg-white text-foreground hover:border-primary/30 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <div className="site-shell">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? "unit" : "units"} available in {filter}
            </p>
            <p className="hidden text-sm font-semibold text-muted-foreground sm:block">
              WhatsApp confirms live stock before payment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
