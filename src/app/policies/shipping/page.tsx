import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy | BarberVault",
  description:
    "BarberVault shipping policy including processing times, shipping rates, delivery windows, and destinations served.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Shipping Policy
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            This Shipping Policy explains how {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) processes and ships orders placed on our website at{" "}
            {siteConfig.url}. By placing an order with us, you agree to the
            terms outlined below.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Order Processing Time
          </h2>
          <p>
            All orders are processed within <strong>1–2 business days</strong>{" "}
            after payment confirmation. Orders are not shipped or delivered on
            weekends or federal holidays. If we experience a high volume of
            orders, processing may take slightly longer. If there is a
            significant delay in shipment of your order, we will contact you via
            email or phone.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Shipping Rates and Delivery Times
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-3 pr-4 font-semibold text-ink">
                    Shipping Method
                  </th>
                  <th className="py-3 pr-4 font-semibold text-ink">
                    Delivery Time
                  </th>
                  <th className="py-3 pr-4 font-semibold text-ink">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Standard Shipping</td>
                  <td className="py-3 pr-4">3–5 business days</td>
                  <td className="py-3 pr-4">$5.99 flat rate</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Free Standard Shipping</td>
                  <td className="py-3 pr-4">3–5 business days</td>
                  <td className="py-3 pr-4">
                    Free on orders over ${siteConfig.freeShippingThreshold}.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Shipping times are estimates and are not guaranteed. Delivery may be
            affected by weather, carrier delays, or other factors beyond our
            control. Business days exclude Saturdays, Sundays, and federal
            holidays.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Free Shipping Threshold
          </h2>
          <p>
            We offer <strong>free standard shipping</strong> on all orders
            totaling <strong>${siteConfig.freeShippingThreshold}.00 or more</strong>{" "}
            before taxes and after any discounts are applied. Orders below this
            threshold will be charged the standard flat rate of $5.99.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Shipping Destinations
          </h2>
          <p>
            At this time, we <strong>ship to the United States only</strong>,
            including all 50 states and U.S. territories (Puerto Rico, U.S.
            Virgin Islands, Guam, American Samoa, and Northern Mariana Islands).
            We do <strong>not</strong> currently offer international shipping.
          </p>
          <p>
            We are working to expand our shipping capabilities to additional
            countries in the future. Please check back for updates.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Order Tracking
          </h2>
          <p>
            Once your order has shipped, you will receive a confirmation email
            containing a tracking number and a link to track your package. Please
            allow up to 24 hours for the tracking information to become active in
            the carrier&apos;s system.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Shipment Confirmation and Order Tracking
          </h2>
          <p>
            You will receive a shipment confirmation email once your order has
            been processed and shipped. This email will include your tracking
              number and a link to the carrier&apos;s tracking page. If you have not
            received a shipping confirmation within 3 business days of placing
            your order, please contact us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Damaged, Lost, or Stolen Packages
          </h2>
          <p>
            {siteConfig.name} is not liable for packages lost or stolen after
            they have been marked as delivered by the carrier. If your package
            arrives damaged, please contact us within 48 hours of delivery at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            with your order number and photos of the damaged item and packaging.
            We will work with the carrier to file a claim and arrange a
            replacement or refund.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Shipping Address Accuracy
          </h2>
          <p>
            Please ensure that your shipping address is complete and accurate at
            the time of checkout. {siteConfig.name} is not responsible for
            packages delivered to an incorrect or incomplete address provided by
            the customer. If a package is returned to us due to an incorrect
            address, we will contact you to arrange reshipment. Additional
            shipping charges may apply.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            P.O. Boxes and APO/FPO Addresses
          </h2>
          <p>
            We ship to P.O. Boxes and APO/FPO/DPO addresses via standard
            shipping. Delivery to these addresses may take additional time.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Contact Us
          </h2>
          <p>
            If you have any questions about our shipping policy, please contact
            us:
          </p>
          <ul className="list-none space-y-1">
            <li>
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-coral hover:underline"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>Phone: {siteConfig.phone}</li>
            <li>
              Address: {siteConfig.address.line1}, {siteConfig.address.city},{" "}
              {siteConfig.address.state} {siteConfig.address.zip},{" "}
              {siteConfig.address.country}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
