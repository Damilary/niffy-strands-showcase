import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, PackageCheck, Sparkles, Truck } from "lucide-react";

import { getProductBySlug, getProducts } from "@/lib/catalog";
import ProductGallery from "@/components/ProductGallery";
import ClickableImage from "@/components/ClickableImage";
import ProductActions from "@/components/ProductActions";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <main className="bg-background pt-28 selection:bg-primary/10 sm:pt-32">
        <section className="site-shell py-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
            <ProductGallery 
              images={product.images} 
              title={product.title} 
              salesCount={product.salesCount} 
            />

            <div className="space-y-7 lg:sticky lg:top-32">
              <div>
                <Link href="/catalog" className="text-sm font-bold text-primary">
                  Back to catalog
                </Link>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {product.category} / {product.texture}
                </p>
                <h1 className="mt-3 font-serif text-5xl leading-none text-foreground sm:text-6xl">
                  {product.title}
                </h1>
                
                <div className="mt-5 flex items-center gap-4">
                  <p className="font-price text-3xl font-black text-foreground">
                    {product.priceRange.split(' - ')[0]}
                  </p>
                  <span className="rounded-full bg-rose-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                    From
                  </span>
                </div>

                <p className="mt-5 max-w-[48ch] text-base leading-7 text-muted-foreground">
                  {product.description}
                </p>

                {product.proofSnippet ? (
                  <div className="mt-5 rounded-[28px] border border-border bg-white p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Why buyers choose it</p>
                    <p className="mt-3 font-serif text-xl italic leading-7 text-foreground">
                      {product.proofSnippet}
                    </p>
                  </div>
                ) : null}
              </div>

              <ProductActions 
                productName={product.title}
                lengths={product.lengths}
                addOns={product.addOns}
                stockNote={product.stockNote}
                deliveryTimeline={product.deliveryTimeline}
              />

              <div className="rounded-[32px] bg-white p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Soft-life details</p>
                <ul className="mt-4 grid gap-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm font-semibold text-muted-foreground">
                      <span className="mt-1 grid size-5 place-items-center rounded-full bg-rose-soft text-primary">
                        <Sparkles className="size-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-white py-12 sm:py-16">
          <div className="site-shell">
            <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-[0_22px_60px_rgba(45,32,37,0.12)]">
                <ClickableImage 
                  src="/images/packaging/lifestyle.png" 
                  alt="Niffy Strands Unboxing Experience" 
                  fill 
                  className="object-cover" 
                />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Delivery and care</p>
                <h2 className="mt-3 font-serif text-4xl leading-none text-foreground sm:text-5xl">
                  Your unit should arrive ready, soft, and protected.
                  </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                    {product.packagingNote || "Your unit arrives in our signature Niffy Satin Pouch, designed for breathability and luxury storage between wears."}
                  </p>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[
                    [PackageCheck, "Protected pack", "Packed to keep lace, curls, or straight texture clean in transit."],
                    [Truck, "Clear delivery", product.deliveryNote || "Delivery timing is confirmed on WhatsApp before payment."],
                    [ArrowRight, "Care support", "After-sale guidance helps the unit stay wearable longer."]
                  ].map(([Icon, title, desc]) => {
                    const TileIcon = Icon as typeof PackageCheck;
                    return (
                    <div key={title as string} className="rounded-[26px] border border-border bg-background p-4">
                      <TileIcon className="size-5 text-primary" />
                      <p className="mt-4 font-serif text-xl leading-none text-foreground">{title as string}</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{desc as string}</p>
                    </div>
                  )})}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
