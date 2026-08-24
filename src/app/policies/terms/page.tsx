import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | BarberVault",
  description:
    "BarberVault terms of service including order acceptance, shipping, returns, intellectual property, liability, arbitration, and governing law.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Terms of Service
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            Welcome to {siteConfig.name}. These Terms of Service (&quot;Terms&quot;)
            govern your use of our website {siteConfig.url} and any purchases
            made through it. By accessing or using our website, you agree to be
            bound by these Terms. If you do not agree to these Terms, please do
            not use our website or make any purchases.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing, browsing, or making a purchase on our website, you
            acknowledge that you have read, understood, and agree to be bound by
            these Terms and all applicable laws and regulations. If you do not
            agree with any part of these Terms, you must not use our website.
          </p>
          <p>
            You represent and warrant that you are at least 18 years of age and
            have the legal capacity to enter into a binding agreement. If you are
            using the website on behalf of a business, you represent that you
            have the authority to bind that business to these Terms.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            2. Product Descriptions and Pricing
          </h2>
          <p>
            We strive to display our products and their descriptions as
            accurately as possible. However, we do not warrant that product
            descriptions, colors, images, pricing, or other content on our
            website are entirely accurate, complete, reliable, current, or
            error-free. We reserve the right to correct any errors or
            inaccuracies and to change or update information at any time without
            prior notice.
          </p>
          <p>
            All prices are listed in U.S. Dollars ({siteConfig.currency}) and
            are subject to change without notice. Prices do not include
            applicable taxes, shipping, or handling charges, which will be added
            to your total at checkout. We reserve the right to modify or
            discontinue any product at any time.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            3. Order Acceptance and Cancellation
          </h2>
          <p>
            All orders placed through our website are subject to acceptance and
            confirmation. We reserve the right to refuse or cancel any order at
            any time, including after the order has been confirmed, for reasons
            including but not limited to:
          </p>
          <ul>
            <li>Product availability or inventory errors</li>
            <li>Suspected fraudulent or unauthorized transactions</li>
            <li>Errors in pricing or product descriptions</li>
            <li>Orders that exceed quantity limits</li>
            <li>Payment processing issues</li>
          </ul>
          <p>
            If we cancel an order, we will notify you and issue a full refund to
            your original payment method. You may cancel an order within{" "}
            <strong>1 hour</strong> of placing it by contacting us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>
            . After 1 hour, the order enters processing and cannot be cancelled
            — it must be returned under our Returns Policy.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            4. Shipping and Delivery
          </h2>
          <p>
            Orders are processed within 1–2 business days and shipped via
            standard shipping (3–5 business days). We currently ship to the
            United States only. Free standard shipping is available on orders
            over ${siteConfig.freeShippingThreshold}.00. For full details, please
            review our{" "}
            <a href="/policies/shipping" className="text-coral hover:underline">
              Shipping Policy
            </a>
            .
          </p>
          <p>
            Delivery times are estimates and are not guaranteed. {siteConfig.name}{" "}
            is not liable for delays caused by shipping carriers, weather, or
            other events beyond our control.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            5. Returns and Refunds
          </h2>
          <p>
            We accept returns within <strong>7 days</strong> of the delivery
            date, subject to the conditions outlined in our Returns Policy.
            Items must be unused, in their original packaging, and accompanied by
            proof of purchase. Certain items are non-returnable, including
            opened personal care items, custom orders, gift cards, items marked
            final sale, and sanitized tools.
          </p>
          <p>
            Refunds are processed within 5–7 business days to the original
            payment method. For full details, please review our{" "}
            <a href="/policies/returns" className="text-coral hover:underline">
              Returns Policy
            </a>{" "}
            and{" "}
            <a href="/policies/refund" className="text-coral hover:underline">
              Refund Policy
            </a>
            .
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            6. Intellectual Property
          </h2>
          <p>
            All content on this website, including but not limited to text,
            graphics, logos, images, product designs, software, and the overall
            look and feel of the website, is the property of {siteConfig.name}{" "}
            or its licensors and is protected by United States and international
            copyright, trademark, and other intellectual property laws.
          </p>
          <p>
            You may not reproduce, distribute, modify, create derivative works
            of, publicly display, publicly perform, republish, download, store,
            or use any content from our website for commercial purposes without
            our express written permission. Trademarks, service marks, and trade
            names of {siteConfig.name} may not be used in connection with any
            product or service without prior written consent.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            7. User Conduct
          </h2>
          <p>You agree not to use our website to:</p>
          <ul>
            <li>Violate any law, regulation, or third-party right</li>
            <li>Infringe upon intellectual property rights</li>
            <li>
              Upload or transmit viruses, malware, or any other malicious code
            </li>
            <li>
              Interfere with the proper functioning of the website or its
              servers
            </li>
            <li>
              Collect or harvest personal information of other users without
              consent
            </li>
            <li>
              Use automated systems (bots, scrapers, crawlers) to access the
              website without permission
            </li>
            <li>Engage in fraudulent, defamatory, or harassing behavior</li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            8. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by applicable law, {siteConfig.name}{" "}
            and its officers, directors, employees, agents, affiliates, and
            licensors shall not be liable for any indirect, incidental,
            special, consequential, or punitive damages, including but not
            limited to loss of profits, data, use, goodwill, or other
            intangible losses, arising out of or in connection with:
          </p>
          <ul>
            <li>Your access to or use of (or inability to access or use) our website</li>
            <li>Any product purchased from or through our website</li>
            <li>
              Any unauthorized access to or use of our servers and/or any
              personal information stored therein
            </li>
            <li>
              Any interruption or cessation of transmission to or from our
              website
            </li>
            <li>
              Any bugs, viruses, or harmful code that may be transmitted through
              our website
            </li>
          </ul>
          <p>
            The total liability of {siteConfig.name} for any claim arising out
            of or relating to these Terms or the use of our website or products
            shall not exceed the amount you paid to {siteConfig.name} for the
            product(s) giving rise to the claim.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            9. Indemnification
          </h2>
          <p>
            You agree to indemnify, defend, and hold harmless {siteConfig.name}{" "}
            and its officers, directors, employees, agents, and affiliates from
            and against any and all claims, liabilities, damages, losses, costs,
            and expenses, including reasonable attorney&apos;s fees, arising out of
            or in any way connected with:
          </p>
          <ul>
            <li>Your use of our website or purchase of products</li>
            <li>Your violation of these Terms</li>
            <li>Your violation of any law or the rights of any third party</li>
            <li>
              Any inaccurate or misleading information you provide to us or on
              the website
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            10. Dispute Resolution — Binding Arbitration
          </h2>
          <p>
            Any dispute, claim, or controversy arising out of or relating to
            these Terms, the website, or any product purchased from us
            (&quot;Dispute&quot;) shall be resolved by binding arbitration administered by
            JAMS (Judicial Arbitration and Mediation Services) under the JAMS
            Streamlined Arbitration Rules and Procedures then in effect, rather
            than in court.
          </p>
          <p>
            The arbitration shall be conducted in Wilmington, Delaware. The
            arbitrator&apos;s award shall be final and binding, and judgment on the
            award may be entered in any court of competent jurisdiction. The
            arbitrator shall have the authority to award any remedies available
            in court. The Federal Arbitration Act governs the interpretation
            and enforcement of this arbitration provision.
          </p>
          <p>
            <strong>Exception:</strong> You may bring a claim in small claims
            court in the jurisdiction where you reside or where the transaction
            occurred, provided the claim is within the jurisdictional limit of
            that court and is brought in your individual capacity.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            11. Class Action Waiver
          </h2>
          <p>
            You and {siteConfig.name} agree that any arbitration or court
            proceeding shall be limited to the dispute between us individually.
            To the fullest extent permitted by law, (a) no arbitration or court
            proceeding shall be joined with any other; (b) there is no right or
            authority for any dispute to be arbitrated or litigated on a class
            action basis or on any representative basis; and (c) no arbitration
            or court proceeding may be brought on behalf of the general public
            or any other persons.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            12. Governing Law
          </h2>
          <p>
            These Terms and any dispute between you and {siteConfig.name} shall
            be governed by and construed in accordance with the laws of the
            State of Delaware, United States, without regard to its conflict of
            law principles. The application of the United Nations Convention on
            Contracts for the International Sale of Goods is expressly excluded.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            13. Changes to These Terms
          </h2>
          <p>
            We reserve the right to modify these Terms at any time. If we make
            material changes, we will notify you by posting the updated Terms on
            this page and updating the &quot;Last updated&quot; date. Your continued use of
            the website after changes are posted constitutes your acceptance of
            the revised Terms. If you do not agree to the revised Terms, you
            must stop using the website.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            14. Severability
          </h2>
          <p>
            If any provision of these Terms is found to be unenforceable or
            invalid, that provision shall be limited or eliminated to the
            minimum extent necessary, and the remaining provisions shall remain
            in full force and effect.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            15. Contact Us
          </h2>
          <p>
            If you have any questions about these Terms of Service, please
            contact us:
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
