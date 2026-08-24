import { readFileSync } from "node:fs";

const requiredCategories = [
  "tool-holders",
  "travel-cases",
  "disinfection-trays",
  "clipper-guards",
  "capes-aprons",
  "clip-boxes",
  "workstation-mats",
  "tool-organizers",
];

const source = readFileSync("src/lib/data/products.ts", "utf8");
const failures = [];

if (/manual-(mat|org)\d+-v\d+/.test(source)) {
  failures.push("Synthetic manual workstation-mat or tool-organizer variants remain.");
}

const match = source.match(/export const products: Product\[\] = (\[[\s\S]*?\]);\s*export function/);
if (!match) {
  failures.push("Could not parse the generated product catalogue.");
} else {
  const products = JSON.parse(match[1]);
  const categoryCounts = new Map();
  const slugs = new Set();

  if (products.length < 70) failures.push(`Product count is below 70: ${products.length}`);

  for (const product of products) {
    categoryCounts.set(product.category, (categoryCounts.get(product.category) ?? 0) + 1);
    if (slugs.has(product.slug)) failures.push(`Duplicate slug: ${product.slug}`);
    slugs.add(product.slug);
    if (product.images.length < 2 || product.images.some((url) => !url.startsWith("/images/products/"))) {
      failures.push(`Invalid local image set: ${product.slug}`);
    }
  }

  for (const category of requiredCategories) {
    if (!categoryCounts.get(category)) failures.push(`Category has no products: ${category}`);
  }

  if (!products.some((product) => product.price >= 3.99 && product.price <= 6.99)) {
    failures.push("Missing required $3.99-$6.99 product.");
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Product integrity checks passed.");
