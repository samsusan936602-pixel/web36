import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warranty Policy | BarberVault",
  description:
    "BarberVault warranty policy covering electronic and non-electronic products, manufacturing defects, claim process, and remedies.",
};

export default function WarrantyPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Warranty Policy
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <p>
            {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) stands behind the quality
            of our products. This Warranty Policy describes the limited warranty
            coverage provided for products purchased through our website at{" "}
            {siteConfig.url}. This warranty is in addition to any rights you may
            have under applicable consumer protection laws.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            1. Warranty Coverage
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-3 pr-4 font-semibold text-ink">
                    Product Type
                  </th>
                  <th className="py-3 pr-4 font-semibold text-ink">
                    Warranty Period
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Electronic Products</td>
                  <td className="py-3 pr-4">1 year from date of purchase</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="py-3 pr-4">Non-Electronic Products</td>
                  <td className="py-3 pr-4">90 days from date of purchase</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Electronic Products (1-Year Limited Warranty)
          </h3>
          <p>
            Electronic products — including but not limited to UV disinfection
            trays, electronic tool organizers, motorized sharpeners, and any
            product containing electrical components — are covered by a{" "}
            <strong>1-year limited warranty</strong> from the original date of
            purchase. This warranty covers manufacturing defects in materials
            and workmanship under normal use.
          </p>

          <h3 className="text-xl font-semibold text-ink mt-6 mb-3">
            Non-Electronic Products (90-Day Limited Warranty)
          </h3>
          <p>
            Non-electronic products — including but not limited to clipper
            guards, capes, aprons, tool organizers, clip boxes, travel cases,
            workstation mats, and tool holders — are covered by a{" "}
            <strong>90-day limited warranty</strong> from the original date of
            purchase. This warranty covers manufacturing defects in materials
            and workmanship under normal use.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            2. What This Warranty Covers
          </h2>
          <p>This limited warranty covers manufacturing defects, including:</p>
          <ul>
            <li>Defective materials used in construction</li>
            <li>Defective workmanship or assembly</li>
            <li>
              Product failure under normal and intended use conditions during the
              warranty period
            </li>
            <li>
              Electronic component malfunctions not caused by user error or
              external damage
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            3. What This Warranty Does Not Cover
          </h2>
          <p>
            This limited warranty does <strong>not</strong> cover damage or
            defects resulting from:
          </p>
          <ul>
            <li>
              <strong>Normal wear and tear</strong> – gradual deterioration from
              regular, expected use.
            </li>
            <li>
              <strong>Misuse or abuse</strong> – using the product in a manner
              inconsistent with its intended purpose or manufacturer
              instructions.
            </li>
            <li>
              <strong>Unauthorized modifications</strong> – any alterations,
              repairs, or modifications made by anyone other than{" "}
              {siteConfig.name} or an authorized service provider.
            </li>
            <li>
              <strong>Accidental damage</strong> – drops, impacts, spills, or
              other accidental damage.
            </li>
            <li>
              <strong>Improper storage or maintenance</strong> – failure to
              follow care and storage instructions provided with the product.
            </li>
            <li>
              <strong>Environmental damage</strong> – damage from exposure to
              extreme temperatures, humidity, fire, flood, or other
              environmental factors.
            </li>
            <li>
              <strong>Third-party accessories</strong> – damage caused by using
              non-approved third-party accessories or replacement parts.
            </li>
            <li>
              <strong>Commercial misuse</strong> – use of consumer-grade
              products in heavy commercial environments beyond their rated
              capacity.
            </li>
            <li>
              <strong>Purchased &quot;as-is&quot; or clearance items</strong> – items sold
              as final sale or clearance may carry no warranty unless explicitly
              stated.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            4. Warranty Claim Process
          </h2>
          <p>To file a warranty claim, please follow these steps:</p>
          <ol>
            <li>
              <strong>Gather documentation:</strong> Collect your original
              receipt, order number, and proof of purchase. Take clear photos of
              the defect or damage.
            </li>
            <li>
              <strong>Contact us:</strong> Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-coral hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              with the subject line &quot;Warranty Claim — [Order Number].&quot; Include
              your name, contact information, order number, date of purchase,
              product name, description of the defect, and attached photos.
            </li>
            <li>
              <strong>Await review:</strong> We will review your claim within
              3–5 business days and respond with instructions on how to proceed.
              We may request that you ship the defective product to us for
              inspection.
            </li>
            <li>
              <strong>Ship the product (if required):</strong> If we request the
              product for inspection, ship it to the address we provide. Please
              include a copy of your proof of purchase and the RMA number we
              assign. Do not send the product without first contacting us and
              receiving an RMA number.
            </li>
            <li>
              <strong>Resolution:</strong> Once we receive and inspect the
              product, we will determine the appropriate remedy and notify you
              within 5–7 business days.
            </li>
          </ol>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            5. Remedies
          </h2>
          <p>
            If a valid warranty claim is approved, {siteConfig.name} will, at its
            sole discretion, provide one of the following remedies:
          </p>
          <ul>
            <li>
              <strong>Repair:</strong> We will repair the defective product at no
              charge.
            </li>
            <li>
              <strong>Replacement:</strong> We will replace the defective product
              with the same or a comparable product. If the original product is
              no longer available, we will offer a comparable replacement of
              equal or greater value.
            </li>
            <li>
              <strong>Refund:</strong> We will issue a refund for the purchase
              price of the defective product.
            </li>
          </ul>
          <p>
            The choice of remedy is at the sole discretion of {siteConfig.name}{" "}
            and depends on the nature of the defect, product availability, and
            other relevant factors.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            6. Shipping Costs for Warranty Claims
          </h2>
          <p>
            The customer is responsible for the cost of shipping the product to
            {siteConfig.name} for warranty inspection. If the warranty claim is
            approved, {siteConfig.name} will cover the cost of shipping the
            repaired or replacement product back to the customer within the
            United States.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            7. Limitations and Exclusions
          </h2>
          <p>
            THIS LIMITED WARRANTY IS THE SOLE AND EXCLUSIVE WARRANTY PROVIDED BY{" "}
            {siteConfig.name.toUpperCase()}. ALL OTHER WARRANTIES, WHETHER
            EXPRESS, IMPLIED, OR STATUTORY, INCLUDING BUT NOT LIMITED TO IMPLIED
            WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE,
            ARE HEREBY DISCLAIMED TO THE FULLEST EXTENT PERMITTED BY LAW.
          </p>
          <p>
            {siteConfig.name} shall not be liable for any incidental,
            consequential, or indirect damages arising from the use of or
            inability to use any product, including but not limited to loss of
            profits, loss of revenue, loss of business, or cost of substitute
            products.
          </p>
          <p>
            This warranty gives you specific legal rights, and you may also have
            other rights that vary from state to state. Some states do not allow
            limitations on implied warranties or the exclusion of incidental or
            consequential damages, so the above limitations may not apply to
            you.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            8. Contact Us
          </h2>
          <p>
            If you have any questions about our warranty policy or wish to file a
            warranty claim, please contact us:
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
