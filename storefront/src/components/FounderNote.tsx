import Image from 'next/image';

export default function FounderNote() {
  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="site-shell">
        <div className="grid gap-6 rounded-[34px] border border-border bg-white p-4 shadow-[0_18px_50px_rgba(45,32,37,0.06)] md:grid-cols-[0.85fr_1.15fr] md:items-center md:p-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-muted">
            <Image 
              src="/images/products/signature-bone-straight/support.jpg"
              alt="Niffy Strands premium hair finish"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          
          <div className="p-2 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">The Niffy standard</p>
            <div className="mt-3">
              <h2 className="font-serif text-4xl leading-none text-foreground sm:text-5xl">
                Soft hair should not come with stress.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                Every unit is checked for density, movement, and how easy it is to love after install. If a texture needs more care, we say it before you pay.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-2 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:grid-cols-3">
              <span className="rounded-full bg-rose-soft px-3 py-2">No pressure selling</span>
              <span className="rounded-full bg-rose-soft px-3 py-2">Care guidance</span>
              <span className="rounded-full bg-rose-soft px-3 py-2">Revamp ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
