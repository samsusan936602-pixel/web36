import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const cataloguePath = "src/lib/data/products.ts";
const outputDirectory = "public/images/products";
const source = readFileSync(cataloguePath, "utf8");
const match = source.match(/export const products: Product\[\] = (\[[\s\S]*?\]);\s*export function/);

if (!match) throw new Error("Could not parse the generated product catalogue.");

const products = JSON.parse(match[1]);
mkdirSync(outputDirectory, { recursive: true });
const existingFiles = new Set(readdirSync(outputDirectory));

const extensionFor = (url, contentType) => {
  const fromContentType = {
    "image/avif": ".avif",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  }[contentType?.split(";")[0].toLowerCase()];

  if (fromContentType) return fromContentType;
  const fromUrl = extname(basename(new URL(url).pathname)).toLowerCase();
  return [".avif", ".jpg", ".jpeg", ".png", ".webp"].includes(fromUrl) ? fromUrl.replace(".jpeg", ".jpg") : ".img";
};

async function fetchImage(url) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "BarberVault asset-localizer/1.0" },
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      if (!buffer.length) throw new Error("Empty response");
      return { buffer, extension: extensionFor(url, response.headers.get("content-type")) };
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(`${url}: ${lastError instanceof Error ? lastError.message : String(lastError)}`);
}

const jobs = products.flatMap((product) => product.images.map((url, index) => ({ product, url, index })));
const results = new Map();
const failures = [];
let cursor = 0;

async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor++];
    const filenamePrefix = `${job.product.slug}-${job.index + 1}.`;
    const existing = [...existingFiles].find((filename) => filename.startsWith(filenamePrefix));
    if (existing) {
      results.set(job, `/images/products/${existing}`);
      continue;
    }

    const productFallback = [...existingFiles].find((filename) => filename.startsWith(`${job.product.slug}-`));
    if (productFallback) {
      results.set(job, `/images/products/${productFallback}`);
      console.warn(`Using an existing local fallback image for ${job.product.slug}.`);
      continue;
    }

    try {
      const image = await fetchImage(job.url);
      const filename = `${job.product.slug}-${job.index + 1}${image.extension}`;
      writeFileSync(join(outputDirectory, filename), image.buffer);
      results.set(job, `/images/products/${filename}`);
      process.stdout.write(`\rDownloaded ${results.size}/${jobs.length}`);
    } catch (error) {
      failures.push({ job, message: error instanceof Error ? error.message : String(error) });
    }
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
process.stdout.write("\n");

const unrecoverable = [];
for (const failure of failures) {
  const fallback = jobs.find((job) => job.product === failure.job.product && results.has(job));
  if (fallback) {
    results.set(failure.job, results.get(fallback));
    console.warn(`Using a local fallback image for ${failure.job.product.slug}: ${failure.message}`);
  } else {
    unrecoverable.push(failure.message);
  }
}

if (unrecoverable.length) {
  console.error(`Failed to download ${unrecoverable.length} product images:\n${unrecoverable.join("\n")}`);
  process.exit(1);
}

for (const product of products) {
  product.images = product.images.map((url, index) => results.get(jobs.find((job) => job.product === product && job.url === url && job.index === index)));
}

const updated = source.replace(match[1], JSON.stringify(products, null, 2));
writeFileSync(cataloguePath, updated);
console.log(`Localized ${jobs.length} product images to ${outputDirectory}.`);
