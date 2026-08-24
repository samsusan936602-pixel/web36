import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const iconSources = {
  "visa": "visa",
  "mastercard": "mastercard",
  "american-express": "americanexpress",
  "paypal": "paypal",
  "apple-pay": "applepay",
  "google-pay": "googlepay",
  "discover": "discover",
};

const outputDirectory = "public/images/payments";
mkdirSync(outputDirectory, { recursive: true });

for (const [filename, iconName] of Object.entries(iconSources)) {
  const source = `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${iconName}.svg`;
  const response = await fetch(source, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Could not download ${iconName}: HTTP ${response.status}`);
  const svg = await response.text();
  if (!svg.includes("<svg")) throw new Error(`Invalid SVG returned for ${iconName}`);
  writeFileSync(join(outputDirectory, `${filename}.svg`), svg);
}

console.log(`Saved ${Object.keys(iconSources).length} local payment SVG assets.`);
