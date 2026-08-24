import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | BarberVault",
  description:
    "BarberVault cookie policy explaining the types of cookies used, their purposes, retention periods, and how to manage them.",
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Cookie Policy
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            This Cookie Policy explains how {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) uses cookies and similar tracking technologies on our website{" "}
            {siteConfig.url}. By using our website, you consent to the use of
            cookies as described in this policy.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            What Are Cookies?
          </h2>
          <p>
            Cookies are small text files placed on your device (computer, tablet,
            or smartphone) by websites you visit. They allow the website to
            recognize your device and remember information about your visit, such
            as your preferences, login state, and browsing behavior. Cookies are
            widely used to make websites work more efficiently and to provide a
            better user experience.
          </p>
          <p>
            In addition to cookies, we may use other tracking technologies such
            as web beacons (pixel tags), local storage, and session storage,
            which function similarly to cookies. Unless otherwise specified,
            references to &quot;cookies&quot; in this policy include all such
            technologies.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Types of Cookies We Use
          </h2>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            1. Essential Cookies
          </h3>
          <p>
            <strong>Purpose:</strong> These cookies are strictly necessary for
            the website to function properly. They enable core functionality
            such as security, network management, accessibility, and the
            shopping cart. Without these cookies, the website cannot operate
            correctly.
          </p>
          <p>
            <strong>Examples:</strong> Session cookies that maintain your login
            state, shopping cart cookies that remember items in your cart,
            security cookies that protect against fraud.
          </p>
          <p>
            <strong>Retention:</strong> Session cookies expire when you close
            your browser. Persistent essential cookies may last up to 1 year.
          </p>
          <p>
            <strong>Can be disabled?</strong> No — these cookies are required for
            the website to function. Disabling them will prevent you from using
            key features.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            2. Analytics Cookies
          </h3>
          <p>
            <strong>Purpose:</strong> These cookies collect information about how
            visitors use our website, such as which pages are visited most
            frequently, how long visitors stay on each page, and whether they
            encounter error messages. This data is aggregated and used to
            improve website performance and user experience.
          </p>
          <p>
            <strong>Examples:</strong> Google Analytics or similar analytics
            tools that track page views, session duration, bounce rate, and user
            flow.
          </p>
          <p>
            <strong>Retention:</strong> Analytics cookies are typically retained
            for up to <strong>2 years</strong>, depending on the specific
            analytics provider.
          </p>
          <p>
            <strong>Can be disabled?</strong> Yes — you can disable analytics
            cookies without affecting core website functionality. You may also
            opt out of Google Analytics by installing the Google Analytics
            Opt-out Browser Add-on.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            3. Marketing Cookies
          </h3>
          <p>
            <strong>Purpose:</strong> These cookies are used to deliver
            advertisements and promotional content that is relevant to your
            interests. They track your browsing activity across different
            websites to build a profile of your interests, allowing us and our
            advertising partners to display targeted ads.
          </p>
          <p>
            <strong>Examples:</strong> Facebook Pixel, Google Ads, retargeting
            pixels, and other advertising platform cookies.
          </p>
          <p>
            <strong>Retention:</strong> Marketing cookies are typically retained
            for <strong>90 days to 1 year</strong>, depending on the advertising
            platform.
          </p>
          <p>
            <strong>Can be disabled?</strong> Yes — you can disable marketing
            cookies. You may also opt out of personalized advertising through
            industry opt-out tools such as the Digital Advertising Alliance (DAA)
            opt-out page or the Network Advertising Initiative (NAI) opt-out
            page.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            4. Functional Cookies
          </h3>
          <p>
            <strong>Purpose:</strong> These cookies enable enhanced functionality
            and personalization, such as remembering your language preference,
            region, preferred currency, and other customized settings. They may
            also be set by third parties whose services we use on our website.
          </p>
          <p>
            <strong>Examples:</strong> Language preference cookies, recently
            viewed products, preferred shipping address, and theme (dark/light
            mode) preferences.
          </p>
          <p>
            <strong>Retention:</strong> Functional cookies are typically retained
            for <strong>1 year</strong>.
          </p>
          <p>
            <strong>Can be disabled?</strong> Yes — disabling functional cookies
            will not break the website, but some personalization features may be
            unavailable.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Third-Party Cookies
          </h2>
          <p>
            In addition to our own cookies, we may use cookies set by third-party
            service providers. These third parties may place cookies on your
            device when you interact with our website. The third-party cookies we
            may use include:
          </p>
          <ul>
            <li>
              <strong>Payment processors</strong> (e.g., Stripe, PayPal) — used
              to securely process payments and detect fraud. These cookies are
              essential for checkout functionality.
            </li>
            <li>
              <strong>Analytics providers</strong> (e.g., Google Analytics) —
              used to measure and analyze website traffic.
            </li>
            <li>
              <strong>Advertising platforms</strong> (e.g., Facebook, Google
              Ads) — used to deliver and measure the effectiveness of advertising
              campaigns.
            </li>
            <li>
              <strong>Email marketing platforms</strong> (e.g., Mailchimp) — used
              to track email engagement and deliver relevant content.
            </li>
          </ul>
          <p>
            Third-party cookies are governed by the respective third parties&apos;
            privacy policies. We encourage you to review those policies for more
            information on how they use cookies.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Cookie Retention Periods
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-3 pr-4 font-semibold text-ink">
                    Cookie Type
                  </th>
                  <th className="py-3 pr-4 font-semibold text-ink">
                    Retention Period
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Essential (Session)</td>
                  <td className="py-3 pr-4">Until browser is closed</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Essential (Persistent)</td>
                  <td className="py-3 pr-4">Up to 1 year</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Analytics</td>
                  <td className="py-3 pr-4">Up to 2 years</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Marketing</td>
                  <td className="py-3 pr-4">90 days to 1 year</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Functional</td>
                  <td className="py-3 pr-4">Up to 1 year</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            How to Manage and Disable Cookies
          </h2>
          <p>
            You have the right to decide whether to accept or reject cookies. You
            can manage your cookie preferences at any time through your browser
            settings. Here&apos;s how to manage cookies in popular browsers:
          </p>
          <ul>
            <li>
              <strong>Google Chrome:</strong> Settings → Privacy and security →
              Cookies and other site data. You can block third-party cookies or
              all cookies.
            </li>
            <li>
              <strong>Mozilla Firefox:</strong> Settings → Privacy &amp; Security
              → Cookies and Site Data. Choose to block cookies or clear them
              after each session.
            </li>
            <li>
              <strong>Safari:</strong> Preferences → Privacy → Cookies and
              website data. Select &quot;Block all cookies&quot; or manage on a per-site
              basis.
            </li>
            <li>
              <strong>Microsoft Edge:</strong> Settings → Cookies and site
              permissions → Cookies and site data. Block or allow cookies as
              needed.
            </li>
          </ul>
          <p>
            <strong>Note:</strong> Disabling essential cookies may prevent you
            from using key features of our website, such as the shopping cart and
            checkout process. Disabling analytics, marketing, or functional
            cookies will not prevent you from using the website but may affect
            your experience.
          </p>
          <p>
            You can also use industry opt-out tools to manage targeted
            advertising cookies:
          </p>
          <ul>
            <li>
              Digital Advertising Alliance (DAA):{" "}
              <a
                href="https://optout.aboutads.info"
                className="text-coral hover:underline"
              >
                optout.aboutads.info
              </a>
            </li>
            <li>
              Network Advertising Initiative (NAI):{" "}
              <a
                href="https://optout.networkadvertising.org"
                className="text-coral hover:underline"
              >
                optout.networkadvertising.org
              </a>
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Updates to This Cookie Policy
          </h2>
          <p>
            We may update this Cookie Policy from time to time to reflect changes
            in our practices or legal requirements. We will post the updated
            policy on this page and update the &quot;Last updated&quot; date. We encourage
            you to review this page periodically.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Contact Us
          </h2>
          <p>
            If you have any questions about our Cookie Policy, please contact us:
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
