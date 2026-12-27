import testimonials from '@/content/testimonials.json';

export default function TestimonialSection() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h4 className="text-xs font-bold tracking-[0.4em] text-accent mb-6 uppercase">Public Proof</h4>
          <h2 className="font-serif text-5xl md:text-6xl text-[#2D2424] leading-tight">
            Stories from the <span className="italic">Strands</span> Community
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.slice(0, 9).map((t) => (
            <div 
              key={t.id} 
              className="bg-background p-10 rounded-[40px] border border-[#F3F1ED] hover:border-accent/20 transition-all group"
            >
              <div className="flex gap-1 mb-8 text-accent/40">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-[#2D2424] leading-relaxed italic mb-8 font-serif">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center justify-between border-t border-[#F3F1ED] pt-8">
                <div>
                  <p className="font-serif text-xl text-[#2D2424]">{t.customerName}</p>
                  <p className="text-xs text-[#2D2424]/40 font-medium tracking-widest uppercase">{t.location}</p>
                </div>
                <div className="text-[10px] bg-accent/10 text-accent px-3 py-1.5 rounded-full font-bold uppercase tracking-wide">
                  {t.proof}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
