import { HeartPulse, MessageCircleHeart, PackageCheck, Truck } from "lucide-react";

export default function TrustSection() {
  const points = [
    {
      title: "Lagos Express",
      desc: "In-stock Lagos orders are coordinated quickly on WhatsApp.",
      icon: Truck,
    },
    {
      title: "Hand-Picked Quality",
      desc: "Every unit is checked for softness, density, and finish.",
      icon: PackageCheck,
    },
    {
      title: "Guided Selection",
      desc: "We help you choose texture, length, and lace before payment.",
      icon: MessageCircleHeart,
    },
    {
      title: "After-Sale Care",
      desc: "Revamp and maintenance keep your best units wearable longer.",
      icon: HeartPulse,
    }
  ];

  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="site-shell">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {points.map((point) => {
            const Icon = point.icon;
            return (
            <div key={point.title} className="rounded-[28px] border border-border bg-white p-5">
              <div className="mb-5 flex size-12 items-center justify-center rounded-full bg-rose-soft text-primary">
                <Icon className="size-5" />
              </div>
              <h3 className="font-serif text-2xl leading-none text-foreground">{point.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {point.desc}
              </p>
            </div>
          )})}
        </div>
      </div>
    </section>
  );
}
