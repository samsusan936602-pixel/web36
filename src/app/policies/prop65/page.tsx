import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposition 65 Warning | BarberVault",
  description:
    "California Proposition 65 warning for BarberVault products, including information on potential chemical exposure.",
};

export default function Prop65Page() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-ink mb-8">
          Proposition 65 Warning
        </h1>
        <div className="prose prose-lg max-w-none text-ink-light space-y-6">
          <p className="text-sm text-ink-light/70">
            Last updated: January 1, 2025
          </p>

          <div className="bg-yellow-50 border border-yellow-400 rounded-lg p-6 my-8">
            <p className="m-0 font-semibold text-yellow-900">
              ⚠ WARNING
            </p>
            <p className="m-0 text-yellow-900">
              This product can expose you to chemicals including lead,
              bisphenol A (BPA), phthalates, and nickel, which are known to the
              State of California to cause cancer, birth defects, or other
              reproductive harm. For more information, go to{" "}
              <a
                href="https://www.P65Warnings.ca.gov"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.P65Warnings.ca.gov
              </a>
              .
            </p>
          </div>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            About Proposition 65
          </h2>
          <p>
            Proposition 65, officially known as the Safe Drinking Water and Toxic
            Enforcement Act of 1986, is a California law that requires
            businesses to provide warnings to California residents about
            exposures to chemicals that have been identified by the State of
            California as causing cancer, birth defects, or other reproductive
            harm.
          </p>
          <p>
            The State of California maintains a list of chemicals known to cause
            these harmful effects, which is updated at least once per year. The
            list currently includes over 900 chemicals. Proposition 65 warnings
            are required for products that may expose consumers to any of the
            listed chemicals, even if the exposure levels are well below
            federal safety standards.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Why {siteConfig.name} Provides This Warning
          </h2>
          <p>
            Some products sold by {siteConfig.name} may contain or be
            manufactured with materials that include trace amounts of chemicals
            on the Proposition 65 list. These chemicals may be present in:
          </p>
          <ul>
            <li>
              <strong>Plastic components</strong> — including but not limited to
              clipper guard casings, tool organizer housings, clip boxes, and
              workstation mat materials. These may contain bisphenol A (BPA) or
              phthalates used as plasticizers in manufacturing.
            </li>
            <li>
              <strong>Metal components</strong> — including but not limited to
              clipper blades, tool holder hardware, and structural metal parts.
              These may contain trace amounts of lead, nickel, chromium, or
              cadmium.
            </li>
            <li>
              <strong>Cords and cables</strong> — electrical cords on electronic
              products such as UV disinfection trays may contain lead or
              phthalates used in PVC insulation.
            </li>
            <li>
              <strong>Surface coatings and finishes</strong> — paints, dyes, and
              protective coatings on certain products may contain lead, cadmium,
              or other listed chemicals.
            </li>
            <li>
              <strong>Textile products</strong> — capes, aprons, and fabric
              materials may contain trace amounts of phthalates or other
              chemicals used in textile processing.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Potential Chemicals of Concern
          </h2>
          <p>
            The following is a non-exhaustive list of chemicals regulated under
            Proposition 65 that may be present in trace amounts in some of our
            products:
          </p>
          <ul>
            <li>
              <strong>Lead</strong> — a heavy metal that may be present in metal
              alloys, electronic solder, surface coatings, and PVC cable
              insulation. Known to cause cancer, birth defects, and reproductive
              harm.
            </li>
            <li>
              <strong>Bisphenol A (BPA)</strong> — a chemical used in the
              production of certain plastics and resins. Known to cause
              reproductive harm.
            </li>
            <li>
              <strong>Phthalates</strong> — including Di(2-ethylhexyl) phthalate
              (DEHP), Di-n-butyl phthalate (DBP), and Butyl benzyl phthalate
              (BBP). Used as plasticizers in flexible plastics and textiles.
              Known to cause cancer, birth defects, and reproductive harm.
            </li>
            <li>
              <strong>Nickel</strong> — a metal used in stainless steel and
              other metal alloys. Known to cause cancer and reproductive harm.
            </li>
            <li>
              <strong>Cadmium</strong> — a heavy metal sometimes found in metal
              coatings, pigments, and batteries. Known to cause cancer, birth
              defects, and reproductive harm.
            </li>
            <li>
              <strong>Chromium (Hexavalent)</strong> — a chemical used in metal
              plating and surface treatments. Known to cause cancer.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            What This Means for You
          </h2>
          <p>
            The presence of a Proposition 65 warning does not necessarily mean
            that a product will cause harm. The warning is provided to inform
            California consumers of potential exposure so they can make informed
            decisions. Many of the chemicals on the Proposition 65 list are
            found in common everyday products, and exposures at or below the
            levels in our products are generally considered safe under federal
            standards.
          </p>
          <p>
            {siteConfig.name} is committed to product safety and continuously
            works with our manufacturers to minimize the presence of these
            chemicals in our products.
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            How to Reduce Exposure
          </h2>
          <p>
            If you are concerned about potential chemical exposure, you can take
            the following precautions:
          </p>
          <ul>
            <li>Wash your hands after handling products, especially before eating.</li>
            <li>
              Use products as intended and follow all care and maintenance
              instructions.
            </li>
            <li>
              Avoid modifying or altering products in ways that may release
              chemicals (e.g., sanding, heating, or melting plastic components).
            </li>
            <li>
              Keep products away from children and pets, especially products with
              small metal or electronic components.
            </li>
          </ul>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            More Information
          </h2>
          <p>
            For more information about Proposition 65, please visit the
            California Office of Environmental Health Hazard Assessment (OEHHA)
            website at{" "}
            <a
              href="https://www.P65Warnings.ca.gov"
              className="text-coral hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.P65Warnings.ca.gov
            </a>
            .
          </p>

          <h2 className="text-2xl font-display font-semibold text-ink mt-10 mb-4">
            Contact Us
          </h2>
          <p>
            If you have any questions about this Proposition 65 warning or about
            specific products, please contact us:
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
