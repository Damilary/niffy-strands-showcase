import Link from "next/link";

export const metadata = {
  title: "Terms of Service | Niffy Strands",
  description: "Terms and conditions for shopping with Niffy Strands - orders, returns, and service policies.",
};

export default function TermsPage() {
  return (
    <main className="bg-background pt-40 pb-32">
      <div className="container mx-auto px-6 max-w-3xl">
        <h4 className="text-xs font-bold tracking-[0.4em] text-accent mb-6 uppercase">Legal</h4>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2D2424] mb-16 leading-tight">Terms of Service</h1>

        <div className="prose prose-lg max-w-none text-[#2D2424]/70 space-y-10">
          <p className="text-sm text-[#2D2424]/40 font-medium">Last updated: May 3, 2026</p>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">1. Overview</h2>
            <p>These Terms of Service govern your use of the Niffy Strands website and your purchase of products and services from Niffy Strands. By placing an order, you agree to these terms.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">2. Orders & Payments</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All orders are placed and confirmed via WhatsApp.</li>
              <li>Payment is required before processing. We accept bank transfers and other methods communicated during your WhatsApp consultation.</li>
              <li>Prices listed on the website are starting prices. Final pricing depends on length, customization, and packaging tier selected.</li>
              <li>An order is confirmed only after payment verification and WhatsApp acknowledgment from our team.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">3. Delivery</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Lagos:</strong> 24-hour delivery for in-stock units.</li>
              <li><strong>Nationwide:</strong> 2-3 business days after payment confirmation.</li>
              <li>Delivery timelines are estimates and may vary due to logistics factors. We will keep you updated via WhatsApp.</li>
              <li>Delivery fees are communicated during order confirmation.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">4. Returns & Exchanges</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Due to the nature of hair products, we do not accept returns on used or installed units.</li>
              <li>If your unit arrives damaged or materially different from what was agreed, contact us within 24 hours of delivery via WhatsApp with photos.</li>
              <li>Exchanges are handled on a case-by-case basis and are subject to stock availability.</li>
              <li>Our WhatsApp matching process is designed to minimize mismatch - we work with you before you pay to ensure fit.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">5. Revamp Services</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Revamp and maintenance services are available for Niffy Strands units.</li>
              <li>Service pricing, turnaround time, and drop-off/pickup details are confirmed via WhatsApp.</li>
              <li>We are not responsible for damage to units caused by improper handling, non-professional installation, or chemical treatments not recommended by us.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">6. Intellectual Property</h2>
            <p>All content on this website - including text, images, logos, product names, and design - is the intellectual property of Niffy Strands. You may not reproduce, distribute, or use any content without written permission.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">7. Limitation of Liability</h2>
            <p>Niffy Strands provides products and services on an &quot;as is&quot; basis. We are not liable for indirect, incidental, or consequential damages arising from product use or service delivery.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">8. Governing Law</h2>
            <p>These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes will be resolved under Nigerian jurisdiction.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">9. Contact</h2>
            <p>For questions about these terms, contact us on WhatsApp at <strong>+234-000-000-0000</strong>.</p>
          </section>
        </div>

        <div className="mt-20 pt-10 border-t border-[#F3F1ED]">
          <Link href="/" className="text-xs font-bold uppercase tracking-[0.2em] text-[#2D2424]/40 hover:text-accent transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
