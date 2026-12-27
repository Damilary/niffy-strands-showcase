'use client';

import { useState } from 'react';
import { buildWhatsAppHref } from '@/lib/whatsapp';

interface WhatsAppButtonProps {
  template: string;
  className?: string;
  productName: string;
  selections?: string;
}

/**
 * WhatsAppButton: guided order-intent capture.
 * Collects a lightweight preference before handoff; this is a UX step, not a security control.
 * Optimized for SEO (link present in the DOM) and a low-friction WhatsApp handoff.
 */
export default function WhatsAppButton({ template, className, productName, selections }: WhatsAppButtonProps) {
  const [showPoI, setShowPoI] = useState(false);
  const [preference, setPreference] = useState('');

  const handleOrderClick = (e: React.MouseEvent) => {
    if (!preference) {
      e.preventDefault();
      setShowPoI(true);
    }
  };

  const finalHref = buildWhatsAppHref(`${template}\n\n[ Order Details ]\nProduct: ${productName}\n${selections ? `Selections: ${selections}\n` : ''}Intent: ${preference || 'Browsing'}`);

  return (
    <div className="relative w-full">
      {/* SEO-Friendly Link */}
      <a
        href={finalHref}
        onClick={handleOrderClick}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Order on WhatsApp</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>

      {/* Proof of Intent Overlay [UX Optimized] */}
      {showPoI && (
        <div className="absolute bottom-full left-0 mb-4 w-full rounded-3xl bg-white p-6 shadow-4xl border border-accent/10 z-50 animate-in fade-in slide-in-from-bottom-4">
          <p className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Quick Check 💗</p>
          <p className="text-sm font-medium text-[#2D2424] mb-6">Which length are you dreaming of?</p>
          <div className="grid grid-cols-3 gap-2">
            {['12"', '18"', '24"'].map((length) => (
              <button
                key={length}
                onClick={() => setPreference(length)}
                className={`rounded-full py-2 text-xs font-bold transition-all ${
                  preference === length
                  ? 'bg-primary text-white scale-105'
                  : 'bg-[#2D2424]/5 text-[#2D2424]/60 hover:bg-[#2D2424]/10'
                }`}
              >
                {length}
              </button>
            ))}
          </div>
          {preference && (
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = finalHref;
                link.target = '_blank';
                link.click();
                setShowPoI(false);
              }}
              className="w-full mt-6 rounded-full bg-accent py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-xl hover:bg-[#b53c5e]"
            >
              Confirm & Connect
            </button>
          )}
        </div>
      )}
    </div>
  );
}
