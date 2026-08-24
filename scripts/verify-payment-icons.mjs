import fs from "node:fs";
import path from "node:path";

const names = ["visa", "mastercard", "american-express", "paypal", "apple-pay", "google-pay", "discover"];
const component = fs.readFileSync("src/components/payment/PaymentIcons.tsx", "utf8");
const failures = [];

for (const name of names) {
  const asset = path.join("public", "images", "payments", `${name}.svg`);
  if (!fs.existsSync(asset)) failures.push(`Missing payment SVG asset: ${asset}`);
  else if (!fs.readFileSync(asset, "utf8").includes("<svg")) failures.push(`Invalid SVG asset: ${asset}`);
  if (!component.includes(`asset: "${name}"`)) failures.push(`PaymentIcons does not render ${name}.svg.`);
}

if (component.includes("<svg")) failures.push("PaymentIcons must use the local brand SVG assets instead of handcrafted SVG markup.");

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Payment SVG assets and component references are complete.");
