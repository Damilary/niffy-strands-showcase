import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Niffy Strands",
  description: "How Niffy Strands collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-background pt-40 pb-32">
      <div className="container mx-auto px-6 max-w-3xl">
        <h4 className="text-xs font-bold tracking-[0.4em] text-accent mb-6 uppercase">Legal</h4>
        <h1 className="font-serif text-5xl md:text-6xl text-[#2D2424] mb-16 leading-tight">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none text-[#2D2424]/70 space-y-10">
          <p className="text-sm text-[#2D2424]/40 font-medium">Last updated: May 3, 2026</p>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">1. Information We Collect</h2>
            <p>When you interact with Niffy Strands - whether through our website, WhatsApp, or social media - we may collect:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Contact information:</strong> Name, phone number, email address, and delivery address when you place an order or contact us for updates.</li>
              <li><strong>Order details:</strong> Product preferences, selected lengths, packaging choices, and service requests shared via WhatsApp.</li>
              <li><strong>Usage data:</strong> Pages visited, time on site, and device information collected via standard web analytics.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To process and fulfill your orders via WhatsApp.</li>
              <li>To send follow-up updates, early access drops, and care tips when you asked to hear from us.</li>
              <li>To improve our products, services, and website experience.</li>
              <li>To provide customer support and after-sale care guidance.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">3. Information Sharing</h2>
            <p>We do not sell, rent, or trade your personal information. We may share data only with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Delivery partners:</strong> To fulfill your order within Lagos and nationwide.</li>
              <li><strong>Payment processors:</strong> To securely handle transactions.</li>
              <li><strong>Legal authorities:</strong> When required by law.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">4. Data Security</h2>
            <p>We take reasonable measures to protect your information. All WhatsApp communications are encrypted end-to-end. Website data is transmitted over secure HTTPS connections.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">5. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request correction or deletion of your data.</li>
              <li>Opt out of marketing communications at any time.</li>
            </ul>
            <p>To exercise any of these rights, contact us on <Link href="https://wa.me/2340000000000" className="text-primary hover:underline">WhatsApp</Link>.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">6. Cookies</h2>
            <p>Our website uses minimal cookies for essential functionality and analytics. We do not use advertising trackers or third-party cookies.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#2D2424]">7. Contact</h2>
            <p>For any privacy-related questions, reach us on WhatsApp at <strong>+234-000-000-0000</strong> or email us at the address provided during your order.</p>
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
