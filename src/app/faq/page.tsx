import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about shipping, returns, and products.",
};

export default function FAQPage() {
  const faqs = [
    { q: "What is your return policy?", a: `We offer a 7-day return window from the date of delivery. Items must be unused and in their original packaging. See our Returns Policy for full details.` },
    { q: "How long does shipping take?", a: "Orders are processed within 1-2 business days. Standard shipping takes 3-5 business days within the United States." },
    { q: "Do you offer free shipping?", a: `Yes! We offer free standard shipping on all orders over $${siteConfig.freeShippingThreshold}.` },
    { q: "What is your warranty policy?", a: "Electronic products come with a 1-year warranty. Non-electronic products come with a 90-day warranty. See our Warranty Policy for details." },
    { q: "How do I track my order?", a: "Once your order ships, you'll receive a tracking number via email. You can use this to track your package on the carrier's website." },
    { q: "Can I cancel or modify my order?", a: "Orders can be cancelled or modified within 1 hour of placing them. Contact us immediately at " + siteConfig.email + " for assistance." },
    { q: "Do you ship internationally?", a: "Currently, we only ship within the United States. We're working on expanding to international markets." },
    { q: "How do I contact customer support?", a: `You can reach us at ${siteConfig.email} or ${siteConfig.phone}, Monday through Friday, 9am to 5pm EST.` },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-2">Frequently Asked Questions</h1>
        <p className="text-ink-light mb-8">Find answers to common questions below.</p>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="bg-white rounded-2xl p-5 card-shadow group">
              <summary className="font-semibold text-ink cursor-pointer flex items-center justify-between list-none">
                {faq.q}
                <span className="text-coral text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-ink-light mt-3 text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
