import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | BarberVault",
  description:
    "BarberVault refund policy including refund processing times, refund methods, partial refunds, and order cancellation terms.",
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Refund Policy
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            This Refund Policy outlines the terms and conditions under which{" "}
            {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) issues refunds. Please read
            this policy carefully. By making a purchase on our website, you
            acknowledge and agree to the terms set forth below.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Refund Eligibility
          </h2>
          <p>
            Refunds are issued in accordance with our Returns Policy. To be
            eligible for a refund, items must be returned within the{" "}
            <strong>7-day return window</strong> from the date of delivery and
            must meet all return eligibility criteria outlined in our Returns
            Policy. Please refer to our Returns Policy for full details.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Refund Processing Time
          </h2>
          <p>
            Approved refunds are processed within <strong>5–7 business days</strong>{" "}
            from the date we receive and inspect the returned item. You will
            receive an email notification once your refund has been processed.
            Please note that your bank or payment processor may require
            additional time to post the refund to your account.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Refund Method
          </h2>
          <p>
            All refunds are issued to the <strong>original payment method</strong>{" "}
            used for the purchase. We are unable to refund to a different card or
            account. If the original payment method is no longer available,
            please contact us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            to discuss alternative arrangements.
          </p>
          <p>
            The refund amount will include the cost of the returned item(s) and
            applicable taxes. Original shipping charges are{" "}
            <strong>non-refundable</strong>, except in cases where the return is
            due to a defective item or an error on our part.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Partial Refunds
          </h2>
          <p>
            In certain situations, we may issue a <strong>partial refund</strong>{" "}
            instead of a full refund. Partial refunds may be granted in the
            following cases:
          </p>
          <ul>
            <li>
              <strong>Damaged items:</strong> If an item arrives with minor
              damage and you choose to keep it rather than return it, we may
              offer a partial refund based on the extent of the damage.
            </li>
            <li>
              <strong>Missing accessories:</strong> If the returned item is
              missing original accessories, packaging, or manuals, a partial
              refund may be issued to account for the missing components.
            </li>
            <li>
              <strong>Signs of use:</strong> If the returned item shows signs of
              use that go beyond reasonable inspection, a restocking fee of up to
              20% may be deducted from the refund amount.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Order Cancellation
          </h2>
          <p>
            You may cancel your order within <strong>1 hour</strong> of placing
            it for a full refund. To cancel an order, email us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            with your order number and &quot;CANCEL&quot; in the subject line as soon as
            possible.
          </p>
          <p>
            If the order has already been processed and shipped, it cannot be
            cancelled and must be returned in accordance with our Returns Policy.
            The 7-day return window and all return eligibility requirements
            apply.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Refunds for Defective or Incorrect Items
          </h2>
          <p>
            If you receive a defective or incorrect item, please contact us
            within 7 days of delivery at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            with your order number, a description of the issue, and photos of the
            item. We will arrange for a full refund or replacement at no
            additional cost to you, including covering return shipping costs.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Gift Card Refunds
          </h2>
          <p>
            Gift cards are non-refundable and cannot be exchanged for cash. If a
            purchase made with a gift card is returned, the refund will be issued
            as store credit or a new gift card of equivalent value.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Sale Items
          </h2>
          <p>
            Refunds for items purchased on sale are subject to the same 7-day
            return window and eligibility criteria as full-price items, unless
            the item was explicitly marked as &quot;Final Sale&quot; or &quot;Non-Returnable&quot;
            at the time of purchase.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Contact Us
          </h2>
          <p>
            If you have any questions about our refund policy, please contact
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
