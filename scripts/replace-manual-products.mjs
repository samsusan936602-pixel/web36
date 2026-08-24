import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const replacements = [
  ["workstation-mats", "https://csssalonsupplies.com/products/hair-tools-professional-anti-fatigue-salon-mat-152cm-x-92cm-ergonomic-comfort.js"],
  ["workstation-mats", "https://csssalonsupplies.com/products/legend-barber-mat-heat-resistant-non-slip-counter-organizer-for-clippers-tools-red.js"],
  ["workstation-mats", "https://csssalonsupplies.com/products/non-slip-tool-mat-storage-tray-barbershop-equipment-organizer.js"],
  ["workstation-mats", "https://csssalonsupplies.com/products/rubber-gabri-barber-mat-tool-storage-non-slip-counter-top-organizer-for-clippers-combs-shears.js"],
  ["workstation-mats", "https://www.barberitems.com/products/stylecraft-pro-professional-barber-mat.js"],
  ["workstation-mats", "https://buybarber.com/products/barber-works-professional-magnetic-barber-workstation-mat.js"],
  ["workstation-mats", "https://esonpro.com/products/eson-barber-mat-station-organiser.js"],
  ["workstation-mats", "https://www.barberitems.com/products/gamma-barber-mat-and-station-organizer.js"],
  ["tool-organizers", "https://csssalonsupplies.com/products/elite-series-professional-barber-trolley-luxury-station-storage-csssalonsupplies.js"],
  ["tool-organizers", "https://csssalonsupplies.com/products/barber-skull-scissors-holder-tool-organizer-professional-salon-storage-case-for-hairdressing-tools.js"],
  ["tool-organizers", "https://csssalonsupplies.com/products/non-slip-scissor-brush-holder-barber-pole-pattern-tool-organiser-for-professional-salons-white.js"],
  ["tool-organizers", "https://csssalonsupplies.com/products/scissor-brush-holder-non-slip-barber-pole-pattern-black.js"],
  ["tool-organizers", "https://buybarber.com/products/barber-works-barber-station-organizer.js"],
  ["tool-organizers", "https://chillyblade.com/products/barber-multi-tool-organizer-holder.js"],
  ["tool-organizers", "https://chillyblade.com/products/comb-holder-5-organizer.js"],
  ["tool-organizers", "https://chillyblade.com/products/scissors-shears-holder-organizer-5-wall-or-table-top-copy.js"],
];

function assertCandidate(product) {
  if (!product.title?.trim()) throw new Error("Candidate is missing a title");
  if (!product.description?.trim()) throw new Error(`${product.title} is missing a description`);
  if (!Array.isArray(product.images) || product.images.length < 2) {
    throw new Error(`${product.title} must include at least two official images`);
  }
  if (!product.images.every((src) => src?.includes("cdn.shopify.com"))) {
    throw new Error(`${product.title} contains a non-Shopify image`);
  }
}

if (process.argv.includes("--verify-fixture")) {
  assertCandidate({ description: "Fixture only", images: [] });
  process.exit(0);
}

function stripHtml(value) {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 90);
}

function toHttps(url) {
  return url.startsWith("//") ? `https:${url}` : url;
}

function toProduct(raw, category) {
  const images = (raw.images ?? []).map(toHttps);
  const description = stripHtml(raw.description ?? "");
  const candidate = { title: raw.title, description, images };
  assertCandidate(candidate);

  const variants = (raw.variants ?? []).map((variant) => ({
    id: `${raw.id}-${variant.id}`,
    title: variant.title === "Default Title" ? "Standard" : variant.title,
    price: Number(variant.price) / 100,
    available: variant.available !== false,
    options: {
      option1: variant.option1 || (variant.title === "Default Title" ? "Standard" : variant.title),
      option2: variant.option2 || "",
      option3: variant.option3 || "",
    },
  }));
  const price = Math.min(...variants.map((variant) => variant.price));

  return {
    title: raw.title.trim(),
    slug: slugify(raw.title),
    description,
    category,
    price,
    compareAtPrice: undefined,
    images: images.slice(0, 5),
    variants,
    tags: Array.isArray(raw.tags) ? raw.tags.slice(0, 5) : String(raw.tags ?? "").split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 5),
    featured: false,
  };
}

async function fetchReplacement(category, endpoint) {
  console.log(`FETCHING: ${endpoint}`);
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; BarberVault product verifier)" },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const raw = await response.json();
      const product = toProduct(raw, category);
      return { product, sourceUrl: endpoint.replace(/\.js$/, "") };
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 500));
    }
  }
  throw new Error(`Failed to fetch ${endpoint}: ${lastError.message}`);
}

function writeCatalogue(products) {
  const header = "// AUTO-GENERATED by scripts/replace-manual-products.mjs\n// Source: verified Shopify product JSON feeds\n// DO NOT EDIT MANUALLY\n\nimport type { Product } from \"@/lib/types\";\n\nexport const products: Product[] = ";
  const footer = "\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(limit = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  if (featured.length >= limit) return featured.slice(0, limit);\n  return [...featured, ...products.filter((p) => !p.featured)].slice(0, limit);\n}\n\nexport function getRelatedProducts(slug: string, category: string, limit = 4): Product[] {\n  return products.filter((p) => p.category === category && p.slug !== slug).slice(0, limit);\n}\n\nexport function searchProducts(query: string): Product[] {\n  const q = query.toLowerCase();\n  return products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));\n}\n";
  writeFileSync("src/lib/data/products.ts", `${header}${JSON.stringify(products, null, 2)};${footer}`);
}

async function main() {
  const source = readFileSync("src/lib/data/products.ts", "utf8");
  const match = source.match(/export const products: Product\[\] = (\[[\s\S]*?\]);\s*export function/);
  if (!match) throw new Error("Could not parse src/lib/data/products.ts");
  const products = JSON.parse(match[1]);
  const retained = products.filter((product) => !product.variants.some((variant) => /manual-(mat|org)\d+-v\d+/.test(variant.id)));
  if (products.length - retained.length !== 16) throw new Error(`Expected 16 synthetic records, found ${products.length - retained.length}`);

  const verified = await Promise.all(replacements.map(async ([category, endpoint]) => {
    const result = await fetchReplacement(category, endpoint);
    console.log(`VERIFIED: ${result.product.title}`);
    return result;
  }));

  const replacementProducts = verified.map(({ product }) => product);
  const slugs = new Set(retained.map((product) => product.slug));
  for (const product of replacementProducts) {
    if (slugs.has(product.slug)) throw new Error(`Duplicate replacement slug: ${product.slug}`);
    slugs.add(product.slug);
  }

  const catalogue = [...retained, ...replacementProducts].map((product, index) => ({ ...product, id: `bv-${index + 1}` }));
  for (const category of ["workstation-mats", "tool-organizers"]) {
    const categoryProducts = catalogue.filter((product) => product.category === category);
    if (!categoryProducts.some((product) => product.featured)) categoryProducts[0].featured = true;
  }

  writeCatalogue(catalogue);
  writeFileSync(path.join("scripts", "product-source-manifest.json"), `${JSON.stringify(verified.map(({ product, sourceUrl }) => ({ title: product.title, slug: product.slug, category: product.category, sourceUrl, images: product.images })), null, 2)}\n`);
  console.log(`Replaced 16 synthetic records. Wrote ${catalogue.length} verified products.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
