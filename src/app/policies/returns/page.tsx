import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns Policy | BarberVault",
  description:
    "BarberVault returns policy including the 7-day return window, eligible items, non-returnable items, and the return process.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Returns Policy
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            At {siteConfig.name}, we want you to be fully satisfied with your
            purchase. This Returns Policy explains the terms and conditions under
            which we accept returns. Please read this policy carefully before
            initiating a return.
          </p>

          <div className="bg-coral/5 border border-coral/20 rounded-lg p-6 my-8">
            <p className="text-ink font-semibold mb-2">
              7-Day Return Window
            </p>
            <p className="m-0">
              You have <strong>7 days from the date of delivery</strong> to
              initiate a return. Returns requested after the 7-day window will
              not be accepted.
            </p>
          </div>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Return Eligibility
          </h2>
          <p>To be eligible for a return, your item must meet the following conditions:</p>
          <ul>
            <li>
              The return is initiated within <strong>7 calendar days</strong> of
              the delivery date.
            </li>
            <li>
              The item is <strong>unused</strong> and in the same condition that
              you received it.
            </li>
            <li>
              The item is in its <strong>original packaging</strong> with all
              tags, accessories, and manuals included.
            </li>
            <li>You have the original receipt or proof of purchase.</li>
            <li>
              The item is not listed under the non-returnable items section
              below.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Non-Returnable Items
          </h2>
          <p>The following items cannot be returned under any circumstances:</p>
          <ul>
            <li>
              <strong>Opened personal care items</strong> – including but not
              limited to combs, brushes, capes, aprons, and any item that has
              been used or removed from its original sealed packaging for
              hygiene reasons.
            </li>
            <li>
              <strong>Custom orders</strong> – items that were made to
              specification or personalized for the customer.
            </li>
            <li>
              <strong>Gift cards</strong> – all gift card sales are final and
              non-refundable.
            </li>
            <li>
              <strong>Items marked as final sale</strong> – any product
            explicitly labeled as &quot;Final Sale&quot; or &quot;Non-Returnable&quot; at the time
              of purchase.
            </li>
            <li>
              <strong>Sanitized tools</strong> – tools that have been cleaned,
              sanitized, or otherwise prepared for use cannot be returned for
              hygiene and safety reasons.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Return Process
          </h2>
          <p>To initiate a return, follow these steps:</p>
          <ol>
            <li>
              <strong>Contact us within 7 days:</strong> Email us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-coral hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              within 7 calendar days of receiving your order. Include your order
              number, the item(s) you wish to return, and the reason for the
              return.
            </li>
            <li>
              <strong>Receive your RMA number:</strong> Once your return request
              is reviewed and approved, we will issue a Return Merchandise
              Authorization (RMA) number along with return shipping instructions.
              The RMA number must be clearly written on the outside of the
              return package.
            </li>
            <li>
              <strong>Ship the item back:</strong> Pack the item securely in its
              original packaging along with all accessories and proof of
              purchase. Ship the package to the address provided in the return
              instructions. Packages without a valid RMA number will not be
              accepted.
            </li>
            <li>
              <strong>Refund processing:</strong> Once we receive and inspect the
              returned item, we will process your refund within{" "}
              <strong>5–7 business days</strong>. You will be notified via email
              when the refund has been issued.
            </li>
          </ol>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Return Shipping Costs
          </h2>
          <p>
            <strong>Customer-paid return shipping:</strong> The customer is
            responsible for paying the shipping costs for returning items unless
            the item is defective or was shipped in error by {siteConfig.name}.
          </p>
          <p>
            <strong>Defective items:</strong> If the item is defective, damaged
            during shipping, or was sent incorrectly, {siteConfig.name} will
            cover the cost of return shipping. We will provide a prepaid return
            shipping label in these cases.
          </p>
          <p>
            Original shipping charges are non-refundable. The cost of return
            shipping (when paid by the customer) will be deducted from the refund
            amount if a prepaid label is provided by us and used by the
            customer.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Refund Processing Time
          </h2>
          <p>
            Once we receive your returned item, we will inspect it and notify you
            of the approval or rejection of your refund. Approved refunds will be
            processed within <strong>5–7 business days</strong> to your original
            method of payment. Depending on your bank or payment processor, it
            may take additional time for the refund to appear on your statement.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Exchanges
          </h2>
          <p>
            We only replace items if they are defective or damaged. If you need
            to exchange a defective or damaged item for the same product, email
            us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-coral hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            within the 7-day return window to arrange an exchange.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Late or Missing Refunds
          </h2>
          <p>
            If you have not received your refund within 10 business days of
            approval, please follow these steps:
          </p>
          <ul>
            <li>Contact your bank or credit card company — refunds may take
              additional processing time.</li>
            <li>Contact your payment processor.</li>
            <li>
              If you have done all of the above and still have not received your
              refund, contact us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-coral hover:underline"
              >
                {siteConfig.email}
              </a>
              .
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Contact Us
          </h2>
          <p>
            If you have any questions about our returns policy, please contact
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
