import { buildWhatsAppHref, getGeneralOrderMessage } from "@/lib/whatsapp";
import { getPrimaryFollowHref } from "@/lib/socials";

export const metadata = {
  title: "About | Niffy Strands",
  description:
    "A premium hair brand built around softness and trust. Learn about Niffy Strands and our commitment to quality.",
};

export default function AboutPage() {
  const followHref = getPrimaryFollowHref();

  return (
    <main className="bg-background pt-32 pb-24">
      <section className="container mx-auto px-6 py-12">
        <div className="max-w-3xl">
          <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">
            About Niffy
          </h4>
          <h1 className="font-serif text-4xl text-[#2d2424] sm:text-5xl md:text-6xl leading-tight">
            A premium hair brand built around softness and trust.
          </h1>
          <p className="max-w-2xl pt-6 text-lg leading-8 text-[#2D2424]/75 font-medium">
            Niffy Strands exists for women who want to look put together without
            gambling on thin hair, poor follow-through, or vendors who disappear
            after payment.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-6 grid gap-6 py-6 lg:grid-cols-2">
        <div className="rounded-[40px] bg-white p-10 border border-[#F3F1ED]">
          <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">
            Brand Story
          </h4>
          <p className="text-lg leading-8 text-[#2D2424]/75 font-medium">
            Niffy Strands is built around a simple promise: soft, feminine,
            confidence-first hair with warm support behind it. We focus on units
            that feel premium in person, not just in photos, and we keep the
            buying experience clear from WhatsApp conversation to delivery.
          </p>
        </div>

        <div className="rounded-[40px] border border-accent/10 bg-accent/5 p-10">
          <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">
            Founder Note
          </h4>
          <p className="text-lg leading-8 text-[#2D2424]/75 font-medium">
            Niffy is built by someone who understands the frustration of paying
            premium prices for hair that sheds, thins, or loses its finish too
            quickly. The goal is simple: help every buyer leave the chat with a
            unit that fits her taste, her lifestyle, and the level of softness
            she is paying for.
          </p>
          <p className="font-serif text-xl text-[#2D2424] mt-8"> - Nifemi A.</p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            [
              "Care Standard",
              "Warm replies, honest product guidance, and recurring service support after the sale.",
            ],
            [
              "Delivery Standard",
              "Nationwide delivery coordinated after WhatsApp confirmation with updates that match your order.",
            ],
            [
              "Trust Standard",
              "Proof-driven selling through testimonials, packaging, follow-up, and aftercare clarity.",
            ],
          ].map(([title, body]) => (
            <div
              key={title}
              className="rounded-[40px] border border-[#F3F1ED] bg-white p-10"
            >
              <p className="font-serif text-2xl text-[#2d2424] mb-4">{title}</p>
              <p className="text-base leading-7 text-[#2D2424]/75">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="rounded-[40px] bg-[#2d2424] px-10 py-16 text-white">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">
                Contact
              </h4>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                Start with WhatsApp. Keep the experience personal.
              </h2>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-end">
              <a
                href={buildWhatsAppHref(getGeneralOrderMessage())}
                className="inline-flex justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:brightness-110"
              >
                Shop on WhatsApp
              </a>
              <a
                href={followHref}
                target={followHref.startsWith("http") ? "_blank" : undefined}
                rel={
                  followHref.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white/80 transition hover:bg-white/5"
              >
                Follow Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
