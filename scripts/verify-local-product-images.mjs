import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync("src/lib/data/products.ts", "utf8");
const match = source.match(/export const products: Product\[\] = (\[[\s\S]*?\]);\s*export function/);

if (!match) throw new Error("Could not parse the generated product catalogue.");

const products = JSON.parse(match[1]);
const failures = [];

for (const product of products) {
  for (const image of product.images) {
    if (!image.startsWith("/images/products/")) {
      failures.push(`${product.slug} still references a remote product image.`);
      continue;
    }

    if (!fs.existsSync(path.join("public", image))) {
      failures.push(`${product.slug} is missing ${image}.`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Verified ${products.length} products use local image files.`);
