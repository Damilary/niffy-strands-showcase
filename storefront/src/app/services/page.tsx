import ServiceCard from "@/components/ServiceCard";
import { getServices } from "@/lib/catalog";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export const metadata = {
  title: "Services | Niffy Strands",
  description: "Professional wig revamp, customization, color bar, and recurring care services. Keep your crown fresh.",
};

export default function ServicesPage() {
  const services = getServices();
  const serviceAnchors: Record<string, string> = {
    "full-wig-revamp": "revamp",
    "knot-bleaching-plucking": "custom",
    "professional-coloring": "color",
    "ventilation-services": "vent",
  };

  return (
    <main className="bg-background pt-32 pb-24">
      <section className="container mx-auto px-6 py-12">
        <div className="max-w-3xl">
          <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">Services</h4>
          <h1 className="font-serif text-4xl text-[#2d2424] sm:text-5xl md:text-6xl leading-tight">
            Maintenance is part of the luxury.
          </h1>
          <p className="max-w-2xl pt-6 text-lg leading-8 text-[#2D2424]/75 font-medium">
            A premium unit should not lose its finish after a few wears. Our service menu is built to restore,
            customize, and restyle your hair so it keeps giving soft-luxury energy long after the first install.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.slug}
              id={serviceAnchors[service.slug] ?? service.slug}
              className="scroll-mt-36"
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-4">
          {[
            ["Revamp", "Reset old units without replacing them before you need to."],
            ["Customization", "Upgrade the hairline, lace finish, and install realism."],
            ["Color Bar", "Move from safe shades to richer statement tones without guessing."],
            ["Recurring Care", "Stay in a maintenance rhythm so your favorite units do not slip into neglect."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[40px] border border-[#F3F1ED] bg-white p-8">
              <p className="font-serif text-2xl text-[#2d2424] mb-4">{title}</p>
              <p className="text-base leading-7 text-[#2D2424]/75">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="rounded-[40px] bg-[#2d2424] px-10 py-16 text-white">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">Recurring Care</h4>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                Your best unit should not look tired after one busy month.
              </h2>
              <p className="pt-6 text-lg leading-8 text-white/80 font-medium">
                Services are how we keep your crown fresh between new purchases. Book revamps, customization, and
                styling before your unit starts to look worn out.
              </p>
            </div>
            <div className="flex justify-start lg:justify-end">
              <a
                href={buildWhatsAppHref("Hi Love! 💗 I'd like help choosing the right Niffy Strands service for my unit.")}
                className="inline-flex rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:brightness-110"
              >
                Book a Service
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
