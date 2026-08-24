import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility Statement | BarberVault",
  description:
    "BarberVault commitment to WCAG 2.1 AA accessibility compliance, including measures taken, known limitations, and feedback mechanisms.",
};

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Accessibility Statement
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            {siteConfig.name} is committed to making our website accessible to
            everyone, including individuals with disabilities. We strive to
            ensure that all visitors to {siteConfig.url} can perceive,
            understand, navigate, and interact with our content and products. We
            are continuously working to improve the accessibility and usability
            of our website.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Our Commitment to Accessibility
          </h2>
          <p>
            We are committed to complying with the accessibility standards
            established under the Web Content Accessibility Guidelines (WCAG)
            2.1, Level AA, as published by the World Wide Web Consortium (W3C).
            These guidelines explain how to make web content more accessible to
            people with a wide range of disabilities, including visual,
            auditory, physical, speech, cognitive, language, learning, and
            neurological disabilities.
          </p>
          <p>
            We view accessibility as an ongoing effort and are dedicated to
            regularly evaluating and improving our website to meet or exceed
            these standards.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Measures We Have Taken
          </h2>
          <p>
            To ensure accessibility, we have implemented the following measures:
          </p>
          <ul>
            <li>
              <strong>Semantic HTML:</strong> Our website is built using
              semantic HTML5 markup to ensure proper structure and meaning for
              assistive technologies such as screen readers.
            </li>
            <li>
              <strong>Keyboard navigation:</strong> All interactive elements —
              links, buttons, forms, and menus — are fully navigable using
              keyboard-only controls. Focus indicators are visible and properly
              styled.
            </li>
            <li>
              <strong>Alt text for images:</strong> Product images and
              informational graphics include descriptive alternative text. purely
              decorative images are marked appropriately to be skipped by screen
              readers.
            </li>
            <li>
              <strong>Color contrast:</strong> Text and interactive elements
              meet WCAG 2.1 AA contrast ratios (minimum 4.5:1 for normal text,
              3:1 for large text).
            </li>
            <li>
              <strong>Responsive design:</strong> Our website is designed to be
              responsive and functional across a range of devices and screen
              sizes, including desktops, tablets, and mobile phones.
            </li>
            <li>
              <strong>Form labels and instructions:</strong> All form fields have
              associated labels, and error messages are clear and descriptive,
              guiding users to correct mistakes.
            </li>
            <li>
              <strong>Descriptive page titles:</strong> Each page has a unique
              and descriptive title to help users understand their location
              within the website.
            </li>
            <li>
              <strong>Skip-to-content link:</strong> A skip-to-main-content link
              is provided to allow keyboard and screen reader users to bypass
              repetitive navigation.
            </li>
            <li>
              <strong>Video and multimedia:</strong> Where video content is
              provided, we aim to include captions, transcripts, or audio
              descriptions as appropriate.
            </li>
            <li>
              <strong>Regular audits:</strong> We conduct periodic accessibility
              audits using both automated tools and manual testing, including
              testing with screen readers (NVDA, VoiceOver) and keyboard-only
              navigation.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Conformance Status
          </h2>
          <p>
            We aim to conform to WCAG 2.1 Level AA. While we work diligently to
            maintain compliance, we recognize that accessibility is an ongoing
            process. We regularly audit our website and remediate issues as they
            are identified.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Known Limitations
          </h2>
          <p>
            While we strive for full accessibility, there may be some current
            limitations:
          </p>
          <ul>
            <li>
              <strong>Third-party content:</strong> Some content on our website
              is provided by third parties (e.g., product review widgets,
              embedded videos, social media feeds). While we select third-party
              providers who prioritize accessibility, we cannot guarantee that
              all third-party content fully complies with WCAG 2.1 AA.
            </li>
            <li>
              <strong>Older archived content:</strong> Some older blog posts or
              archived pages may not yet meet current accessibility standards.
              We are working to remediate these pages on a priority basis.
            </li>
            <li>
              <strong>Complex interactive widgets:</strong> Certain advanced
              product comparison tools or configuration interfaces may have
              limited keyboard or screen reader support. We are actively
              improving these features.
            </li>
            <li>
              <strong>PDFs and downloadable documents:</strong> Some PDF
              documents may not be fully tagged or accessible. If you need an
              alternative format, please contact us.
            </li>
          </ul>
          <p>
            If you encounter an accessibility barrier on our website, please
            report it to us so we can address it promptly.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Compatibility With Assistive Technology
          </h2>
          <p>
            We design our website to be compatible with commonly used assistive
            technologies, including:
          </p>
          <ul>
            <li>Screen readers: NVDA, JAWS, VoiceOver (macOS/iOS), TalkBack (Android)</li>
            <li>Screen magnifiers: ZoomText, Magnifier (Windows), built-in OS magnification</li>
            <li>Speech recognition software: Dragon NaturallySpeaking</li>
            <li>Keyboard-only navigation and switch devices</li>
          </ul>
          <p>
            We test across major browsers including Chrome, Firefox, Safari, and
            Edge. If you experience compatibility issues with a specific
            assistive technology, please let us know.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Feedback and Reporting Issues
          </h2>
          <p>
            We welcome your feedback on the accessibility of our website. If you
            have encountered any accessibility barriers, have difficulty using
            any part of our website, or have suggestions for improvement, please
            let us know. We take all feedback seriously and will work to resolve
            issues as quickly as possible.
          </p>
          <p>You can reach us through the following channels:</p>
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
              Mail: {siteConfig.address.line1}, {siteConfig.address.city},{" "}
              {siteConfig.address.state} {siteConfig.address.zip},{" "}
              {siteConfig.address.country}
            </li>
          </ul>
          <p>
            When reporting an accessibility issue, please include the following
            information to help us address it efficiently:
          </p>
          <ul>
            <li>The web address (URL) of the page where you encountered the issue</li>
            <li>A description of the problem you experienced</li>
            <li>The type of assistive technology you were using (if any)</li>
            <li>Your browser and operating system</li>
          </ul>
          <p>
            We aim to respond to accessibility feedback within 2 business days
            and work to resolve identified issues within a reasonable timeframe.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Third-Party Accessibility Resources
          </h2>
          <ul>
            <li>
              W3C Web Content Accessibility Guidelines (WCAG) 2.1:{" "}
              <a
                href="https://www.w3.org/TR/WCAG21/"
                className="text-coral hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                w3.org/TR/WCAG21
              </a>
            </li>
            <li>
              Web Accessibility Initiative (WAI):{" "}
              <a
                href="https://www.w3.org/WAI/"
                className="text-coral hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                w3.org/WAI
              </a>
            </li>
            <li>
              ADA.gov — Information and Technical Assistance on the Americans
              with Disabilities Act:{" "}
              <a
                href="https://www.ada.gov"
                className="text-coral hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                ada.gov
              </a>
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Updates to This Statement
          </h2>
          <p>
            We may update this Accessibility Statement from time to time to
            reflect changes in our accessibility practices or to comply with new
            standards. We will post the updated statement on this page and
            update the &quot;Last updated&quot; date accordingly.
          </p>
        </div>
      </div>
    </div>
  );
}
