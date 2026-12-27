import Link from "next/link";

import type { Service } from "@/lib/catalog";
import { buildWhatsAppHref } from "@/lib/whatsapp";

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[26px] border border-[#ecdde1] bg-white p-6 shadow-[0_18px_48px_rgba(62,33,41,0.05)]">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#a3828a]">{service.serviceType}</p>
        <h3 className="font-serif text-3xl text-[#2d2424]">{service.title}</h3>
        <p className="text-sm leading-7 text-[#6f6161]">{service.description}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {service.benefits.map((benefit) => (
          <span
            key={benefit}
            className="rounded-full bg-[#fbf0f3] px-3 py-1 text-xs font-medium text-[#7e666b]"
          >
            {benefit}
          </span>
        ))}
      </div>

      <div className="mt-auto space-y-4 pt-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#a3828a]">Price</p>
            <p className="font-price text-lg font-bold text-[#2d2424]">{service.priceLabel}</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.2em] text-[#a3828a]">Turnaround</p>
            <p className="text-sm font-medium text-[#2d2424]">{service.turnaround}</p>
          </div>
        </div>

        <Link
          href={buildWhatsAppHref(service.whatsappTemplate)}
          className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition hover:brightness-110"
        >
          Book on WhatsApp
        </Link>
      </div>
    </article>
  );
}
