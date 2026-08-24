import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
let pass = 0, fail = 0;
const results = [];

function check(name, condition, detail = "") {
  if (condition) { pass++; results.push(`PASS: ${name}`); }
  else { fail++; results.push(`FAIL: ${name} ${detail}`); }
}

function walkDir(dir, exts) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walkDir(full, exts));
    } else if (exts.some(ext => entry.name.endsWith(ext))) {
      files.push(full);
    }
  }
  return files;
}

const allFiles = walkDir(SRC, [".tsx", ".ts"]);

// 1. No "30-day" references
let has30Day = false;
for (const f of allFiles) {
  const c = fs.readFileSync(f, "utf-8").toLowerCase();
  if (c.includes("30-day") || c.includes("30 day") || c.includes("30day")) {
    has30Day = true;
    results.push(`   Found in: ${f}`);
  }
}
check("1. No 30-day references", !has30Day);

// 2. Product count >= 70
const productsFile = fs.readFileSync(path.join(SRC, "lib", "data", "products.ts"), "utf-8");
const productCount = (productsFile.match(/"id": "bv-/g) || []).length;
check("2. Product count >= 70", productCount >= 70, `(found ${productCount})`);

// 3. Category count matches config
const configContent = fs.readFileSync(path.join(SRC, "config", "site.ts"), "utf-8");
const configCatCount = (configContent.match(/slug:/g) || []).length;
check("3. Categories defined in config", configCatCount >= 8, `(found ${configCatCount})`);

// 4. Low price item ($3.99-$6.99)
const prices = [...productsFile.matchAll(/"price":\s*([\d.]+)/g)].map(m => parseFloat(m[1]));
const hasLowPrice = prices.some(p => p >= 3.99 && p <= 6.99);
check("4. Low price item ($3.99-$6.99)", hasLowPrice);

// 5. No social media buttons (excluding policy pages which may mention them)
let hasSocial = false;
for (const f of allFiles) {
  if (f.includes("policies")) continue;
  const c = fs.readFileSync(f, "utf-8").toLowerCase();
  if (c.includes("instagram") || c.includes("facebook") || c.includes("tiktok")) {
    hasSocial = true;
    results.push(`   Social found in: ${f}`);
  }
}
check("5. No social media buttons", !hasSocial);

// 6. All policy pages exist
const policies = ["shipping", "returns", "refund", "privacy", "terms", "warranty", "cookies", "prop65", "accessibility"];
const allPoliciesExist = policies.every(p => fs.existsSync(path.join(SRC, "app", "policies", p, "page.tsx")));
check("6. All 9 policy pages exist", allPoliciesExist);

// 7-10. Footer links
const footerContent = fs.readFileSync(path.join(SRC, "components", "layout", "Footer.tsx"), "utf-8");
check("7. Footer: Do Not Sell My Info", footerContent.includes("Do Not Sell"));
check("8. Footer: Prop 65 Warning", footerContent.includes("Prop 65"));
check("9. Footer: Cookie Policy", footerContent.includes("Cookie Policy"));
check("10. Footer: Accessibility", footerContent.includes("Accessibility"));

// 11-18. Payment icons
const paymentContent = fs.readFileSync(path.join(SRC, "components", "payment", "PaymentIcons.tsx"), "utf-8");
const paymentAssetDirectory = path.join(ROOT, "public", "images", "payments");
const paymentAssets = ["visa", "mastercard", "american-express", "paypal", "apple-pay", "google-pay", "discover"];
check("11. Payment icons use SVG", paymentAssets.every((asset) => {
  const file = path.join(paymentAssetDirectory, `${asset}.svg`);
  return fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes("<svg");
}));
check("12. Payment icons: Visa", paymentContent.includes("Visa"));
check("13. Payment icons: Mastercard", paymentContent.includes("Mastercard"));
check("14. Payment icons: AmEx", paymentContent.includes("American Express"));
check("15. Payment icons: PayPal", paymentContent.includes("PayPal"));
check("16. Payment icons: Apple Pay", paymentContent.includes("Apple Pay"));
check("17. Payment icons: Google Pay", paymentContent.includes("Google Pay"));
check("18. Payment icons: Discover", paymentContent.includes("Discover"));

// 19-21. SEO files
check("19. sitemap.ts exists", fs.existsSync(path.join(SRC, "app", "sitemap.ts")));
check("20. robots.txt exists", fs.existsSync(path.join(ROOT, "public", "robots.txt")));
check("21. icon.svg exists", fs.existsSync(path.join(SRC, "app", "icon.svg")));

// 22-23. next.config
const nextConfig = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf-8");
check("22. next.config has remotePatterns", nextConfig.includes("remotePatterns"));
check("23. next.config: cdn.shopify.com", nextConfig.includes("cdn.shopify.com"));

// 24. No demo/dev text
for (const page of ["checkout/page.tsx", "auth/login/page.tsx", "auth/register/page.tsx"]) {
  const c = fs.readFileSync(path.join(SRC, "app", page), "utf-8").toLowerCase();
  const hasDemo = c.includes("demo") || c.includes("development") || c.includes("preview") || c.includes("test mode");
  check(`24. No demo text in ${page}`, !hasDemo);
}

// 25. Cookie banner
const cookieContent = fs.readFileSync(path.join(SRC, "components", "layout", "CookieBanner.tsx"), "utf-8");
check("25. Cookie banner: Got it button", cookieContent.includes("Got it"));

// 26. Cart drawer
check("26. CartDrawer exists", fs.existsSync(path.join(SRC, "components", "cart", "CartDrawer.tsx")));

// 27. Header sticky
const headerContent = fs.readFileSync(path.join(SRC, "components", "layout", "Header.tsx"), "utf-8");
check("27. Header is sticky", headerContent.includes("sticky"));

// Print results
console.log("\n=== AUDIT RESULTS ===");
results.forEach(r => console.log(r));
console.log(`\n${pass} passed, ${fail} failed out of ${pass + fail}`);
if (fail > 0) process.exit(1);
