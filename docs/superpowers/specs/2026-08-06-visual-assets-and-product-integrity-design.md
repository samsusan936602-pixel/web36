# Visual Assets and Product Integrity Design

## Goal

Improve BarberVault's visual merchandising while ensuring every product image is an exact match for the product record. Preserve the site's permanent compliance rules: no social buttons, 7-day returns, at least 70 products, a $3.99–$6.99 relevant item, and SVG payment marks.

## Scope

1. Replace the 16 manually created `workstation-mats` and `tool-organizers` records with verifiable, real products from the approved Shopify source stores. Each replacement must have a source product page, a matching name and description, and at least two source CDN images of that exact product. Generated imagery is never used for a product record.
2. Generate a desktop-first homepage hero background and supporting non-product campaign imagery. These images are editorial brand assets only: no discernible product SKU, logo, or in-image copy.
3. Redesign the payment mark component as a restrained, aligned SVG badge row, retaining Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.

## Data and Asset Flow

- Official Shopify product JSON feeds are queried for candidate replacements.
- A candidate is accepted only after its title/category, source URL, and each selected CDN image are visually checked against the product record.
- The source record's title, description, price, variants, tags, and images replace the manual record together. No synthetic variants are retained when a source provides variants.
- Generated campaign images are saved in project-owned public assets and referenced only by marketing sections.
- The payment component remains code-native SVG so it is sharp, accessible, and independent of external image hosting.

## Visual Direction

- **Hero:** dark, cinematic barbershop workstation at blue hour; warm brass highlights; deep ink and restrained coral accents; generous dark negative space for existing headline and calls to action; no text, watermark, brand marks, or identifiable retail product packaging.
- **Supporting campaigns:** editorial close-ups of tools, material texture, and a professional workspace; same moody lighting and palette; no SKU-specific claims.
- **Payment row:** compact white or mist cards, 1px neutral border, 6–8px radius, normalized mark sizing and baseline; no surrounding payment-method prose.

## Error Handling

- Reject duplicate product slugs, fewer than two images, unavailable source images, and category/title mismatches.
- If a source candidate cannot meet the exact-match requirement, omit it and continue sourcing rather than repurposing a generic image.
- Keep the total product count at or above 70 and retain at least one valid product in every configured category.

## Acceptance Checks

- All 16 manual product IDs are absent; their replacements have official product sources and matching images.
- Product count is at least 70, categories are populated, and the $3.99–$6.99 item remains.
- Homepage campaign images are local, load through Next.js image handling, and are not used in product records.
- Payment marks are all SVG and visually aligned at desktop and mobile widths.
- `node scripts/audit.mjs`, `node scripts/check-count.mjs`, lint, and production build complete successfully.

## Out of Scope

- Company identity/contact placeholder replacement.
- Authentication, payments, checkout processing, email delivery, or any other backend API implementation.
- Social media links or buttons.
