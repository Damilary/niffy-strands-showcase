import { HeartHandshake, MessageCircleHeart, Sparkles } from "lucide-react";

export default function ProductTruth() {
  const truths = [
    {
      title: "Full to the ends",
      description: "No thin, wispy bottoms after your first install.",
      icon: Sparkles,
    },
    {
      title: "Matched on WhatsApp",
      description: "Texture, length, and finish are confirmed before payment.",
      icon: MessageCircleHeart,
    },
    {
      title: "After-sale care",
      description: "Revamp and care support keep your unit wearable for longer.",
      icon: HeartHandshake,
    }
  ];

  return (
    <section className="border-y border-border bg-white py-8">
      <div className="site-shell">
        <div className="grid gap-3 md:grid-cols-3">
          {truths.map((truth) => {
            const Icon = truth.icon;
            return (
            <div key={truth.title} className="flex items-start gap-4 rounded-3xl bg-rose-soft/70 p-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                <Icon className="size-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-foreground">{truth.title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{truth.description}</p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>
  );
}
