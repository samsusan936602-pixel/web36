# Visual Assets and Product Integrity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace synthetic product records with source-verifiable products, add editorial campaign assets to the homepage, and polish the payment SVG row.

**Architecture:** Product replacement is performed by a deterministic Node script that sources official Shopify product JSON, then writes the generated catalogue. A separate integrity verifier prevents manual-record IDs and image/title mismatches from returning. Image generation produces project-owned editorial assets used exclusively by the homepage; payment marks remain inline React SVGs.

**Tech Stack:** Next.js 16.3 App Router, TypeScript, Tailwind CSS v4, Node.js scripts, built-in ImageGen, lucide-react.

---

## File Structure

- `scripts/replace-manual-products.mjs` — replaces the 16 synthetic records with exact-source Shopify candidates and regenerates `products.ts`.
- `scripts/verify-product-integrity.mjs` — asserts product data has no synthetic records, each product has two images, and configured categories remain populated.
- `src/lib/data/products.ts` — generated catalogue output only; never hand-edited.
- `public/images/campaign/hero-barbershop.webp` — ImageGen-created desktop hero asset.
- `public/images/campaign/guides-workstation.webp` — editorial image for the Expert Guides section.
- `public/images/campaign/brand-story.webp` — editorial image for the Brand Story section.
- `src/app/page.tsx` — consumes local campaign images with readable overlays and accessible alt text.
- `src/components/payment/PaymentIcons.tsx` — consistent inline SVG payment-badge implementation.
- `docs/superpowers/specs/2026-08-06-visual-assets-and-product-integrity-design.md` — approved design reference.

### Task 1: Establish product-integrity verification

**Files:**

- Create: `scripts/verify-product-integrity.mjs`
- Test: `scripts/verify-product-integrity.mjs`

- [ ] **Step 1: Write the failing integrity assertions**

Create the verifier with the required manual-ID assertion before changing data:

```js
import { readFileSync } from "node:fs";

const source = readFileSync("src/lib/data/products.ts", "utf8");
const failures = [];

if (/manual-(mat|org)\\d+-v\\d+/.test(source)) {
  failures.push("Synthetic manual workstation-mat or tool-organizer variants remain.");
}

if (failures.length) {
  console.error(failures.join("\\n"));
  process.exit(1);
}
```

- [ ] **Step 2: Run the verifier to confirm the expected failure**

Run: `node scripts/verify-product-integrity.mjs`

Expected: exits `1` and prints `Synthetic manual workstation-mat or tool-organizer variants remain.`

- [ ] **Step 3: Extend the verifier with catalogue safeguards**

Parse the exported JSON payload from `products.ts` and fail for a missing category, fewer than 70 products, fewer than two CDN images, duplicate slugs, or no product priced from `$3.99` to `$6.99`:

```js
const match = source.match(/export const products: Product\\[\\] = (\\[[\\s\\S]*?\\]);\\n\\nexport function/);
const products = JSON.parse(match[1]);
const categoryCounts = new Map();
const slugs = new Set();

for (const product of products) {
  categoryCounts.set(product.category, (categoryCounts.get(product.category) ?? 0) + 1);
  if (slugs.has(product.slug)) failures.push(`Duplicate slug: ${product.slug}`);
  slugs.add(product.slug);
  if (product.images.length < 2 || product.images.some((url) => !url.includes("cdn.shopify.com"))) {
    failures.push(`Invalid source image set: ${product.slug}`);
  }
}
```

- [ ] **Step 4: Run the verifier after implementation**

Run: `node scripts/verify-product-integrity.mjs`

Expected: still fails only because the 16 synthetic records have not yet been replaced.

### Task 2: Replace synthetic product records from official sources

**Files:**

- Create: `scripts/replace-manual-products.mjs`
- Modify: `src/lib/data/products.ts`
- Test: `scripts/verify-product-integrity.mjs`

- [ ] **Step 1: Write a failing candidate-selection assertion**

In `scripts/replace-manual-products.mjs`, fail before data changes when a candidate does not include the source requirements:

```js
function assertCandidate(product, category) {
  if (!product.title?.trim()) throw new Error("Candidate is missing a title");
  if (!product.body_html?.trim()) throw new Error(`${product.title} is missing a description`);
  if (!Array.isArray(product.images) || product.images.length < 2) {
    throw new Error(`${product.title} must include at least two official images`);
  }
  if (!product.images.every(({ src }) => src?.includes("cdn.shopify.com"))) {
    throw new Error(`${product.title} contains a non-Shopify image`);
  }
  return category;
}
```

- [ ] **Step 2: Run the selection script with a known incomplete object**

Run: `node scripts/replace-manual-products.mjs --verify-fixture`

Expected: exits `1` with `Candidate is missing a title`.

- [ ] **Step 3: Implement source collection and replacement**

Fetch only approved Shopify JSON feeds and use category-specific title keywords. Replace every record containing a `manual-mat` or `manual-org` variant ID with a source product only after `assertCandidate` passes; map the source title, stripped description, price, source variants, tags, and at least two image URLs together. Regenerate IDs sequentially and write through the same header/footer pattern as `scripts/fetch-v3.mjs`.

```js
const replacements = selected.map((product, index) => ({
  id: `bv-${index + 1}`,
  title: product.title.trim(),
  slug: slugify(product.title),
  description: stripHtml(product.body_html),
  category: selectedCategory(product),
  price: minimumPrice(product.variants),
  images: product.images.map(({ src }) => src).slice(0, 5),
  variants: sourceVariants(product.variants),
  tags: String(product.tags).split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 5),
  featured: false,
}));
```

- [ ] **Step 4: Generate the product data**

Run: `node scripts/replace-manual-products.mjs`

Expected: prints 16 replacements and writes `src/lib/data/products.ts` without `manual-mat` or `manual-org` identifiers.

- [ ] **Step 5: Verify the data regression checks pass**

Run: `node scripts/verify-product-integrity.mjs; node scripts/check-count.mjs; node scripts/audit.mjs`

Expected: each command exits `0`; product total is at least 70 and all configured categories are nonzero.

### Task 3: Generate and validate editorial campaign assets

**Files:**

- Create: `public/images/campaign/hero-barbershop.webp`
- Create: `public/images/campaign/guides-workstation.webp`
- Create: `public/images/campaign/brand-story.webp`

- [ ] **Step 1: Generate the hero asset using built-in ImageGen**

Use this prompt:

```text
Use case: ads-marketing
Asset type: widescreen ecommerce homepage hero background
Primary request: a dark cinematic professional barbershop workstation at blue hour
Scene/backdrop: charcoal stone counter, precise barber tools arranged as editorial still life, softly out-of-focus chair and mirror in the distance
Style/medium: premium photoreal editorial photography
Composition/framing: 16:9 wide, tools and warm brass practical light concentrated on the right half, generous deep-shadow negative space on the left for existing white page copy
Lighting/mood: moody deep-ink blue ambience with restrained warm coral and gold highlights
Constraints: no readable text, no logos, no watermarks, no brand packaging, no discernible retail product SKU, no people
Avoid: clutter, neon, social media iconography, artificial typography
```

- [ ] **Step 2: Inspect and persist the chosen hero**

Visually inspect the result for copy-safe negative space, no text/logos, and a usable 16:9 crop. Save the selected output as `public/images/campaign/hero-barbershop.webp`.

- [ ] **Step 3: Generate two supporting editorial images**

Generate a 4:3 `guides-workstation.webp` showing a clean close-up of a stainless tool tray and folded barber cape, and a square `brand-story.webp` showing an atmospheric empty barber chair and mirror. Use the same dark ink, warm brass, coral, and gold lighting; forbid text, logos, brand packaging, people, and SKU-specific products.

- [ ] **Step 4: Inspect dimensions and ensure the files are project-owned**

Run: `Get-ChildItem public/images/campaign | Select-Object Name,Length`

Expected: the three named files exist with nonzero byte sizes under `public/images/campaign`.

### Task 4: Wire campaign assets into the homepage

**Files:**

- Modify: `src/app/page.tsx:1-198`
- Modify: `src/app/globals.css:139-143`

- [ ] **Step 1: Add a temporary failing static-asset assertion**

Run this command before changing `page.tsx`:

```powershell
if ((Get-Content -Raw src/app/page.tsx) -notmatch 'hero-barbershop') { throw 'Hero asset is not yet wired.' }
```

Expected: throws `Hero asset is not yet wired.`

- [ ] **Step 2: Implement the hero background and supporting imagery**

Add `Image` background layers with `fill`, `priority`, responsive `sizes`, and `object-cover`. Keep the hero heading, call-to-action text, and DOM order intact. Place a `bg-ink/70` gradient overlay above the hero image. Replace the guide number placeholder and brand-story statistic placeholder only with the two campaign image compositions; preserve the existing article copy and links.

```tsx
<Image
  src="/images/campaign/hero-barbershop.webp"
  alt=""
  fill
  priority
  sizes="100vw"
  className="object-cover object-[68%_center]"
/>
<div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" aria-hidden="true" />
```

- [ ] **Step 3: Run the static-asset assertion to confirm it passes**

Run the Step 1 PowerShell command.

Expected: exits `0`.

### Task 5: Rebuild payment marks as consistent inline SVG badges

**Files:**

- Modify: `src/components/payment/PaymentIcons.tsx:1-84`
- Test: `scripts/audit.mjs`

- [ ] **Step 1: Create a failing SVG-card assertion**

Run:

```powershell
if ((Get-Content -Raw src/components/payment/PaymentIcons.tsx) -notmatch 'payment-badge') { throw 'Payment badge styling has not been added.' }
```

Expected: throws `Payment badge styling has not been added.`

- [ ] **Step 2: Implement the normalized badge wrapper**

Use semantic list markup and a uniform card wrapper around the existing inline SVG artwork. Preserve all seven names and keep each mark SVG-based:

```tsx
<ul className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
  {icons.map((icon) => (
    <li key={icon.name} className="payment-badge" aria-label={icon.name}>
      <span className="sr-only">{icon.name}</span>
      {icon.svg}
    </li>
  ))}
</ul>
```

Add the following global class:

```css
.payment-badge {
  display: grid;
  width: 48px;
  height: 32px;
  place-items: center;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--color-mist-dark) 88%, white);
  border-radius: 7px;
  background: white;
  box-shadow: 0 1px 2px rgba(15, 15, 35, 0.08);
}
```

- [ ] **Step 3: Verify the badge assertion and payment audit**

Run: `powershell -NoProfile -Command "if ((Get-Content -Raw src/components/payment/PaymentIcons.tsx) -notmatch 'payment-badge') { throw 'Payment badge styling has not been added.' }"; node scripts/audit.mjs`

Expected: exits `0` and audit reports all 29 checks passing.

### Task 6: Run final verification

**Files:**

- Verify: `src/lib/data/products.ts`
- Verify: `src/app/page.tsx`
- Verify: `src/components/payment/PaymentIcons.tsx`

- [ ] **Step 1: Check the complete change set**

Run: `git diff --check; git status --short`

Expected: no whitespace errors; only the planned assets, scripts, component/page/style, and documentation files are changed.

- [ ] **Step 2: Run the complete project validation suite**

Run: `node scripts/verify-product-integrity.mjs; node scripts/check-count.mjs; node scripts/audit.mjs; npm run lint; npx next build`

Expected: every command exits `0`; the audit reports 29 passed and the production build finishes successfully.

- [ ] **Step 3: Review visual output**

Run the development server and inspect desktop and mobile widths. Confirm the hero copy remains readable, campaign assets do not show prohibited text/logos, payment badges align in the footer, and no generated image appears on a product page.
