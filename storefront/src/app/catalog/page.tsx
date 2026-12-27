import { Suspense } from "react";
import { getProducts } from "@/lib/catalog";
import CatalogContent from "@/app/catalog/CatalogContent";

export default async function Catalog() {
  const products = getProducts();

  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={<div className="pt-40 text-center font-serif italic">Loading Catalog...</div>}>
        <CatalogContent initialProducts={products} />
      </Suspense>
    </main>
  );
}
