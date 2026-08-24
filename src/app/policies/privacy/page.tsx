import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | BarberVault",
  description:
    "BarberVault privacy policy detailing information collection, usage, sharing practices, and your CCPA rights.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Privacy Policy
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Effective date: January 1, 2025
          </p>

          <p>
            {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting
            your privacy. This Privacy Policy explains how we collect, use,
            disclose, and safeguard your information when you visit our website{" "}
            {siteConfig.url} or make a purchase from us. We comply with the
            California Consumer Privacy Act (CCPA) and other applicable privacy
            laws. Please read this policy carefully to understand our practices
            regarding your personal information.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            1. Information We Collect
          </h2>
          <p>We collect several types of information, including:</p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Personal Information You Provide
          </h3>
          <ul>
            <li>
              <strong>Contact information:</strong> Full name, email address,
              phone number, and shipping/billing address.
            </li>
            <li>
              <strong>Payment information:</strong> Credit/debit card number,
              expiration date, billing address, and other payment details. We do
              not store full credit card numbers on our servers — payment is
              processed through secure third-party payment processors.
            </li>
            <li>
              <strong>Account information:</strong> If you create an account, we
              collect your username, password (encrypted), and account
              preferences.
            </li>
            <li>
              <strong>Order information:</strong> Products ordered, order
              history, shipping preferences, and order status.
            </li>
            <li>
              <strong>Communication data:</strong> Emails, messages, or other
              communications you send to us.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Information Collected Automatically
          </h3>
          <ul>
            <li>
              <strong>Browsing data:</strong> IP address, browser type and
              version, device type, operating system, pages visited, time spent
              on pages, referring website, and pages accessed.
            </li>
            <li>
              <strong>Usage data:</strong> Information about how you interact
              with our website, including clicks, scrolls, and navigation
              patterns.
            </li>
            <li>
              <strong>Location data:</strong> Approximate location based on IP
              address. We do not collect precise GPS location data.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            2. How We Use Your Information
          </h2>
          <p>We use the information we collect for the following purposes:</p>
          <ul>
            <li>
              <strong>Order processing and fulfillment:</strong> To process
              payments, arrange shipping, and deliver orders to you.
            </li>
            <li>
              <strong>Customer communication:</strong> To respond to your
              inquiries, provide order updates, and send important account or
              policy notifications.
            </li>
            <li>
              <strong>Marketing and promotions:</strong> To send you promotional
              emails, newsletters, and product updates. You may opt out of
              marketing communications at any time by clicking the unsubscribe
              link in our emails or contacting us directly.
            </li>
            <li>
              <strong>Account management:</strong> To create and manage your
              account, process returns and exchanges, and provide customer
              support.
            </li>
            <li>
              <strong>Website improvement:</strong> To analyze usage data and
              improve our website, products, and services.
            </li>
            <li>
              <strong>Security and fraud prevention:</strong> To detect,
              prevent, and address technical issues, fraud, and security
              incidents.
            </li>
            <li>
              <strong>Legal compliance:</strong> To comply with applicable laws,
              regulations, and legal processes.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            3. How We Share Your Information
          </h2>
          <p>
            We do not sell your personal information to third parties. We may
            share your information in the following circumstances:
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Service Providers
          </h3>
          <p>
            We share your information with trusted third-party service providers
            who perform services on our behalf, including:
          </p>
          <ul>
            <li>Payment processing (e.g., credit card processors)</li>
            <li>Shipping and logistics (e.g., USPS, UPS, FedEx)</li>
            <li>Email and marketing service providers</li>
            <li>Analytics and website hosting providers</li>
            <li>Customer support platforms</li>
          </ul>
          <p>
            These providers are contractually bound to protect your information
            and are prohibited from using it for any other purpose.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Legal Compliance
          </h3>
          <p>
            We may disclose your information when required by law, court order,
            or government regulation, or when we believe in good faith that
            disclosure is necessary to protect our rights, your safety, or the
            safety of others.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Business Transfers
          </h3>
          <p>
            If {siteConfig.name} is involved in a merger, acquisition, or sale
            of assets, your information may be transferred as part of that
            transaction. We will notify you of any such change in ownership.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            4. Your CCPA Rights
          </h2>
          <p>
            If you are a California resident, you have the following rights under
            the California Consumer Privacy Act (CCPA):
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Right to Know
          </h3>
          <p>
            You have the right to request that we disclose what personal
            information we have collected about you, the categories of
            information, the sources, the purpose of collection, and the third
            parties with whom we share it.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Right to Delete
          </h3>
          <p>
            You have the right to request that we delete the personal
            information we have collected about you, subject to certain
            exceptions under California law (e.g., information needed to complete
            transactions or comply with legal obligations).
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Right to Opt-Out of Sale
          </h3>
          <p>
            You have the right to opt-out of the &quot;sale&quot; of your personal
            information. Under the CCPA, &quot;sale&quot; is broadly defined and may
            include certain data sharing practices. {siteConfig.name} does not
            sell your personal information for monetary compensation. However,
            certain data sharing with third parties for advertising or analytics
            purposes may be considered a &quot;sale&quot; under the CCPA.
          </p>
          <p>
            To exercise your right to opt-out, please click the{" "}
            <strong>&quot;Do Not Sell My Personal Information&quot;</strong> link available
            in our website footer, or email us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Right to Non-Discrimination
          </h3>
          <p>
            We will not discriminate against you for exercising any of your CCPA
            rights. We will not deny you goods or services, charge different
            prices, or provide a different level of service based on your
            exercise of these rights.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            How to Exercise Your Rights
          </h3>
          <p>
            To exercise any of your CCPA rights, please submit a request to us
            by:
          </p>
          <ul>
            <li>
              Emailing us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-coral hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              with the subject line &quot;CCPA Request&quot;
            </li>
            <li>Calling us at {siteConfig.phone}</li>
          </ul>
          <p>
            We will verify your identity before processing your request and
            respond within 45 days of receipt. If we need more time, we will
            notify you in writing.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            5. Do Not Sell My Personal Information
          </h2>
          <p>
            As noted above, {siteConfig.name} does not sell your personal
            information for monetary gain. However, to comply with CCPA
            requirements, we provide a &quot;Do Not Sell My Personal Information&quot;
            link in the footer of our website. Clicking this link will opt you
            out of any data sharing practices that may qualify as a &quot;sale&quot; under
            California law.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            6. Cookies and Tracking Technologies
          </h2>
          <p>
            We use cookies and similar tracking technologies (web beacons, pixel
            tags, etc.) to track activity on our website and store certain
            information. Cookies help us improve your browsing experience,
            analyze website traffic, and deliver relevant advertisements.
          </p>
          <p>
            For detailed information about the types of cookies we use, their
            purposes, and how to manage them, please review our{" "}
            <a href="/policies/cookies" className="text-coral hover:underline">
              Cookie Policy
            </a>
            .
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            7. Data Security
          </h2>
          <p>
            We implement appropriate technical, administrative, and physical
            security measures designed to protect your personal information from
            unauthorized access, disclosure, alteration, or destruction. These
            measures include SSL encryption for data transmission, secure
            payment processing, restricted access to personal data, and regular
            security reviews. However, no method of transmission over the
            internet is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            8. Data Retention
          </h2>
          <p>
            We retain your personal information for as long as necessary to
            fulfill the purposes outlined in this Privacy Policy, comply with
            legal obligations, resolve disputes, and enforce our agreements.
            When your data is no longer needed, we will securely delete or
            anonymize it.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            9. Children&apos;s Privacy
          </h2>
          <p>
            Our website is not intended for children under the age of 13. We do
            not knowingly collect personal information from children under 13.
            If you believe we have collected information from a child under 13,
            please contact us immediately at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            and we will take steps to delete such information.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            10. Changes to This Privacy Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any material changes by posting the new Privacy Policy on this
            page and updating the effective date at the top. We encourage you to
            review this page periodically.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            11. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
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
