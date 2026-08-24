import Link from "next/link";
import { siteConfig, productCategories } from "@/config/site";
import PaymentIcons from "@/components/payment/PaymentIcons";

const policyLinks = [
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Returns Policy", href: "/policies/returns" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms of Service", href: "/policies/terms" },
  { label: "Warranty Policy", href: "/policies/warranty" },
  { label: "Cookie Policy", href: "/policies/cookies" },
  { label: "Prop 65 Warning", href: "/policies/prop65" },
  { label: "Accessibility Statement", href: "/policies/accessibility" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-4">{siteConfig.name}</h3>
            <p className="text-sm leading-relaxed mb-4">
              Premium barber and salon tools for professionals and home users. Built to last, designed to impress.
            </p>
            <p className="text-xs text-white/50">
              {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
            </p>
            <p className="text-xs text-white/50 mt-1">{siteConfig.email}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              {productCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/shop/${cat.slug}`} className="hover:text-gold transition-colors">
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
              <li><Link href="/shop" className="hover:text-gold transition-colors">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><Link href="/policies/privacy" className="hover:text-gold transition-colors">Do Not Sell My Info</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <PaymentIcons />
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-white/40">
            <Link href="/policies/prop65" className="hover:text-gold transition-colors">Prop 65 Warning</Link>
            {" | "}
            <Link href="/policies/cookies" className="hover:text-gold transition-colors">Cookie Policy</Link>
            {" | "}
            <Link href="/policies/accessibility" className="hover:text-gold transition-colors">Accessibility</Link>
            {" | "}
            <Link href="/policies/privacy" className="hover:text-gold transition-colors">Do Not Sell My Info</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
