import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const header = fs.readFileSync(path.join(root, "src/components/layout/Header.tsx"), "utf8");
const shop = fs.readFileSync(path.join(root, "src/app/shop/page.tsx"), "utf8");

function expect(source, fragment, message) {
  if (!source.includes(fragment)) {
    throw new Error(message);
  }
}

expect(header, 'aria-label="Search products"', "Header must expose an accessible product search control.");
expect(header, 'href="/auth/login"', "Header must link to the login page.");
expect(header, 'href="/auth/register"', "Header must link to the registration page.");
expect(shop, "useSearchParams", "Shop must read the keyword passed from the header search.");
expect(shop, "includes(query)", "Shop must filter products by the keyword search.");

console.log("Header account actions and product search are wired.");
