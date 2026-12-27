'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, MessageCircle, ShoppingBag } from 'lucide-react';
import { buildOrderMessage, buildWhatsAppHref } from '@/lib/whatsapp';

interface AddOn {
  name: string;
  price: string;
}

interface ProductActionsProps {
  productName: string;
  lengths: string[];
  addOns: AddOn[];
  stockNote?: string;
  deliveryTimeline?: string;
}

/**
 * ProductActions: Client-side logic for order precision.
 * Tracks length and add-on selections to ensure Niffy gets full details.
 */
export default function ProductActions({ productName, lengths, addOns, stockNote, deliveryTimeline }: ProductActionsProps) {
  const [selectedLength, setSelectedLength] = useState<string>(lengths[0]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const toggleAddOn = (label: string) => {
    setSelectedAddOns(prev => 
      prev.includes(label) 
        ? prev.filter(a => a !== label) 
        : [...prev, label]
    );
  };

  const orderHref = buildWhatsAppHref(buildOrderMessage({
    productName,
    selectedLength,
    addOns: selectedAddOns,
  }));

  const selectedSummary = `${selectedLength} ${productName}`;

  return (
    <div className="rounded-[32px] border border-border bg-white p-5 shadow-[0_18px_50px_rgba(45,32,37,0.06)] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Build your order</p>
          <h2 className="mt-2 font-serif text-3xl leading-none text-foreground">Pick length. Confirm on WhatsApp.</h2>
        </div>
        <div className="hidden rounded-full bg-rose-soft px-4 py-2 text-xs font-bold text-primary sm:block">
          Live stock check
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-rose-soft p-4">
        <p className="text-sm font-semibold text-foreground">{stockNote || "Some lengths move faster than others."}</p>
        <p className="mt-2 text-xs font-semibold text-muted-foreground">
          {deliveryTimeline || "Delivery timing is confirmed before payment."}
        </p>
      </div>

      <div className="mt-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Length</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {lengths.map((length) => (
            <button
              key={length}
              type="button"
              onClick={() => setSelectedLength(length)}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition-all ${
                selectedLength === length
                ? 'border-primary bg-primary text-white shadow-[0_10px_24px_rgba(198,61,104,0.18)]'
                : 'border-border bg-white text-foreground hover:border-primary/30'
              }`}
            >
              {length}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-border bg-background p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Your selection</p>
        <p className="mt-2 font-serif text-2xl leading-tight text-foreground">{selectedSummary}</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {selectedAddOns.length > 0
            ? `${selectedAddOns.length} add-on${selectedAddOns.length > 1 ? "s" : ""} will be included in your WhatsApp message.`
            : "We will carry this exact length into WhatsApp so ordering starts with less back and forth."}
        </p>
      </div>

      {addOns.length > 0 && (
        <div className="mt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Add-ons</p>
          <div className="mt-3 grid gap-2">
            {addOns.map((addon) => {
              const label = `${addon.name} (${addon.price})`;
              const selected = selectedAddOns.includes(label);
              return (
              <button
                key={addon.name}
                type="button"
                onClick={() => toggleAddOn(label)}
                className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-left transition-all ${
                  selected
                  ? 'border-primary bg-rose-soft text-foreground'
                  : 'border-border bg-white text-muted-foreground hover:border-primary/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`grid size-5 place-items-center rounded-full border ${selected ? 'border-primary bg-primary text-white' : 'border-border'}`}>
                    {selected ? <Check className="size-3" /> : null}
                  </div>
                  <span className="text-sm font-bold">{addon.name}</span>
                </div>
                <span className="text-xs font-bold">{addon.price}</span>
              </button>
            )})}
          </div>
        </div>
      )}

      <div className="mt-7 grid gap-3">
        <Link
          href={orderHref}
          className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-bold text-white shadow-[0_16px_36px_rgba(198,61,104,0.22)] transition hover:brightness-105"
        >
          Order this unit
          <ShoppingBag className="ml-2 size-4" />
        </Link>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/services#custom"
            className="inline-flex w-full items-center justify-center rounded-full border border-border bg-white px-6 py-4 text-sm font-bold text-foreground transition hover:border-primary/30 hover:text-primary"
          >
            Ask for styling guidance
            <MessageCircle className="ml-2 size-4" />
          </Link>
          <div className="rounded-full border border-border bg-white px-5 py-4 text-center text-sm font-semibold text-muted-foreground">
            Live stock is confirmed before payment.
          </div>
        </div>
      </div>
      </div>
  );
}
