import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} and our mission to provide premium barber and salon tools.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-6">About {siteConfig.name}</h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p>{siteConfig.name} was founded with a simple mission: to provide professional-grade barber and salon tools that meet the demands of modern barbers and stylists. Every product in our catalog is tested in real barbershops to ensure it meets our standards for durability, functionality, and value.</p>
          <p>We believe that great tools make great cuts. That&apos;s why we work directly with manufacturers and suppliers to bring you the best products at competitive prices. From clipper guards to travel cases, our curated collection covers every aspect of your workflow.</p>
          <p>Based in {siteConfig.address.city}, {siteConfig.address.state}, we serve barbers and stylists across the United States. Whether you&apos;re a seasoned professional or just starting out, we&apos;re here to help you find the right tools for the job.</p>
          <h2 className="text-2xl font-display font-bold text-ink mt-8">Our Values</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Quality:</strong> We only stock products that meet our professional standards.</li>
            <li><strong>Value:</strong> Competitive pricing without compromising on quality.</li>
            <li><strong>Service:</strong> Fast shipping, easy returns, and responsive customer support.</li>
            <li><strong>Community:</strong> We support the barber and stylist community through education and engagement.</li>
          </ul>
          <h2 className="text-2xl font-display font-bold text-ink mt-8">Contact Us</h2>
          <p>Have questions? Reach out to us at <a href={`mailto:${siteConfig.email}`} className="text-coral hover:underline">{siteConfig.email}</a> or call {siteConfig.phone}. We&apos;re here to help Monday through Friday, 9am to 5pm EST.</p>
        </div>
      </div>
    </div>
  );
}
