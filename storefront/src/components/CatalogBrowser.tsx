"use client";

import { useMemo, useState } from "react";

import type { Product } from "@/lib/catalog";

import ProductCard from "./ProductCard";

type CatalogBrowserProps = {
  products: Product[];
};

export default function CatalogBrowser({ products }: CatalogBrowserProps) {
  const filters = useMemo(() => ["All units", ...new Set(products.map((product) => product.texture))], [products]);
  const [activeFilter, setActiveFilter] = useState("All units");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All units") {
      return products;
    }

    return products.filter((product) => product.texture === activeFilter);
  }, [activeFilter, products]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {filters.map((filter) => {
          const isActive = filter === activeFilter;
          const count =
            filter === "All units"
              ? products.length
              : products.filter((product) => product.texture === filter).length;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-primary bg-primary text-white shadow-lg shadow-primary/15"
                  : "border-primary/20 bg-white text-primary hover:border-primary/40 hover:bg-primary/5"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {filteredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
