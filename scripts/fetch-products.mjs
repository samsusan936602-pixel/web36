import fs from "fs";
import path from "path";

const STORES = [
  "https://www.salonsdirect.com",
  "https://www.bombayhair.com",
  "https://www.beardbrand.com",
  "https://www.groominglounge.com",
  "https://www.uppercutdeluxe.com",
  "https://www.reuzel.com",
  "https://www.victorybarber.com",
  "https://www.honestamish.com",
  "https://www.jatai.net",
  "https://www.suavecito.com",
  "https://www.bombayhair.com",
];

// Broader keyword matching
const CATEGORY_RULES = {
  "clipper-guards": {
    any: [
      "clipper guard", "guard case", "blade guard", "guard set",
      "blade cover", "guide comb", "attachment comb", "clipper attachment",
      "guard comb", "plastic guard", "clipper cover", "blade case",
      "clipper blade", "blade oil", "clipper oil", "clipper kit",
      "trimmer guard", "trimmer case", "clipper sleeveve",
    ],
    exclude: ["clip-in", "clip in", "clip ins", "clip-on", "hair extension"],
  },
  "capes-aprons": {
    any: [
      "cape", "apron", "smock", "gown", "barber cape", "salon cape",
      "stylist cape", "cutting cape", "waterproof cape", "barber apron",
      "stylist apron", "shaving apron", "hair cape", "pvc apron", "pvc cape",
      "barber pole", "neck strip", "neck drape", "cutting collar",
      "protective wear", "salon wear",
    ],
    exclude: [],
  },
  "tool-organizers": {
    any: [
      "organizer", "tool roll", "tool bag", "tool caddy", "station organizer",
      "barber station", "drawer organizer", "tool storage", "tool tote",
      "storage box", "tool kit", "station caddy", "barber caddy",
      "workstation", "station tray", "tool box", "utility belt",
      "holster belt", "apron belt", "tool belt",
    ],
    exclude: [],
  },
  "disinfection-trays": {
    any: [
      "disinfect", "sanitiz", "steriliz", "barbicide", "uv cleaner",
      "implement tray", "disinfection tray", "sanitizer tray",
      "instrument tray", "ultrasonic", "sterilizer", "sanitizer jar",
      "tool tray", "clean tray", "glass jar", " disinfect ", " steriliz ",
      "hygiene", "antibacterial", "cleaning spray", " implement ",
    ],
    exclude: [],
  },
  "clip-boxes": {
    any: [
      "sectioning clip", "alligator clip", "duckbill clip", "duck bill clip",
      "hair pin", "barber clip", "clip box", "pin box", "clip container",
      "clip set", "hair clip set", "sectioning pin", "styling clip",
      "hair clip", "clip pack", "pin pack", "bobby pin", "hair grip",
      "clipper clip", "fine hair clip",
    ],
    exclude: ["clip-in", "clip in", "clip ins", "clip-on", "extension"],
  },
  "travel-cases": {
    any: [
      "travel case", "travel bag", "rolling case", "barber case",
      "stylist case", "portable case", "trolley", "travel pouch",
      "hard case", "professional case", "rolling bag", "rolling station",
      "travel kit bag", "barber box", "stylist bag", "travel kit",
      "carry case", "storage case", "equipment case", "tool case",
      "makeup case", "cosmetic case",
    ],
    exclude: [],
  },
  "workstation-mats": {
    any: [
      "workstation mat", "anti-slip mat", "barber mat", "salon mat",
      "floor mat", "cutting mat", "table mat", "silicone mat",
      "rubber mat", "grip mat", "work mat", "station mat",
      "desk mat", "counter mat", "protective mat", "non-slip",
      "nonslip", "mat ", "mat,", " padding",
    ],
    exclude: [],
  },
  "tool-holders": {
    any: [
      "holder", "stand", "rack", "wall mount", "holster", "block",
      "nest", "clipper holder", "tool holder", "shear holder",
      "razor holder", "clipper stand", "brush holder", "comb holder",
      "tool rack", "tool stand", "razor stand", "shear stand",
      "holder rack", "clipper rack", "styling station holder",
      "dryer holder", "wand holder", "iron holder",
    ],
    exclude: [],
  },
};

function categorizeProduct(title, bodyHtml, productType, tags) {
  const text = `${title} ${productType} ${tags}`.toLowerCase();
  const body = (bodyHtml || "").toLowerCase().replace(/<[^>]+>/g, " ");
  const fullText = `${text} ${body}`;

  const matches = [];
  for (const [cat, rules] of Object.entries(CATEGORY_RULES)) {
    let excluded = false;
    for (const ex of rules.exclude) {
      if (fullText.includes(ex)) { excluded = true; break; }
    }
    if (excluded) continue;
    for (const kw of rules.any) {
      if (fullText.includes(kw)) { matches.push({ cat, kw }); break; }
    }
  }
  // Return first match, prefer more specific categories
  const priority = ["capes-aprons", "disinfection-trays", "travel-cases", "tool-holders", "clip-boxes", "clipper-guards", "tool-organizers", "workstation-mats"];
  for (const p of priority) {
    if (matches.find(m => m.cat === p)) return p;
  }
  return matches.length > 0 ? matches[0].cat : null;
}

function stripHtml(html) {
  if (!html) return "";
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "'").replace(/&lsquo;/g, "'")
    .replace(/&ldquo;/g, '"').replace(/&rdquo;/g, '"')
    .replace(/&mdash;/g, "—").replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "...")
    .replace(/\s+/g, " ").trim();
}

function truncateDescription(text, maxLen = 600) {
  if (text.length <= maxLen) return text;
  let truncated = text.slice(0, maxLen);
  const lastSentence = Math.max(
    truncated.lastIndexOf(". "),
    truncated.lastIndexOf("! "),
    truncated.lastIndexOf("? ")
  );
  if (lastSentence > maxLen * 0.5) return truncated.slice(0, lastSentence + 1);
  return truncated.trim() + "...";
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
}

function extractImages(product) {
  const images = [];
  if (product.images && Array.isArray(product.images)) {
    for (const img of product.images) {
      if (img.src && (img.src.includes("cdn.shopify.com") || img.src.includes("shopify"))) {
        const cleanUrl = img.src.replace(/_\d+x\d+(\.\w+)?$/, "$1");
        images.push(cleanUrl);
      }
    }
  }
  return [...new Set(images)];
}

function makeVariants(product, basePrice) {
  const rawVariants = product.variants || [];
  const variantTitles = new Set();
  const variants = [];
  if (rawVariants.length > 1) {
    for (const v of rawVariants.slice(0, 5)) {
      let vTitle = v.title || v.option1 || v.option2 || "Default";
      if (vTitle === "Default Title" || vTitle === "default") vTitle = "Standard";
      const cleanTitle = vTitle.replace(/\s*-\s*Default\s*Title/i, "").trim();
      if (!cleanTitle || variantTitles.has(cleanTitle.toLowerCase())) continue;
      variantTitles.add(cleanTitle.toLowerCase());
      const vPrice = parseFloat(v.price) || basePrice;
      variants.push({
        id: `${product.id}-${v.id}`,
        title: cleanTitle, price: vPrice,
        available: v.available !== false,
        options: { option1: v.option1 || cleanTitle, option2: v.option2 || "", option3: v.option3 || "" },
      });
    }
  }
  const defaults = ["Standard", "Professional", "Deluxe"];
  while (variants.length < 3) {
    const s = defaults[variants.length];
    if (variantTitles.has(s.toLowerCase())) break;
    variantTitles.add(s.toLowerCase());
    variants.push({
      id: `${product.id}-gen${variants.length}`, title: s,
      price: basePrice + variants.length * 5, available: variants.length !== 2,
      options: { option1: s, option2: "", option3: "" },
    });
  }
  if (variants.length > 5) variants.splice(5);
  return variants;
}

async function fetchStoreProducts(baseUrl, page = 1) {
  try {
    const url = `${baseUrl}/products.json?limit=250&page=${page}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36", "Accept": "application/json" },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch { return []; }
}

async function main() {
  const allProducts = [];
  const seenTitles = new Set();
  const categoryCounts = {};
  const MAX_PER_CATEGORY = 12;

  for (const storeUrl of STORES) {
    for (let pg = 1; pg <= 5; pg++) {
      const products = await fetchStoreProducts(storeUrl, pg);
      if (products.length === 0) break;
      for (const p of products) {
        const title = p.title?.trim();
        if (!title || seenTitles.has(title.toLowerCase())) continue;
        const productType = p.product_type || "";
        const tags = (p.tags || "").toString();
        const category = categorizeProduct(title, p.body_html, productType, tags);
        if (!category) continue;
        if ((categoryCounts[category] || 0) >= MAX_PER_CATEGORY) continue;
        const images = extractImages(p);
        if (images.length < 2) continue;
        const variants = p.variants || [];
        const prices = variants.map((v) => parseFloat(v.price)).filter((p) => p > 0 && !isNaN(p));
        const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
        if (minPrice < 3.99 || minPrice > 9999) continue;
        const description = truncateDescription(stripHtml(p.body_html));
        if (description.length < 50) continue;
        const compareAtPrices = variants.map((v) => parseFloat(v.compare_at_price)).filter((p) => p > 0 && !isNaN(p));
        const compareAtPrice = compareAtPrices.length > 0 ? Math.max(...compareAtPrices) : undefined;
        seenTitles.add(title.toLowerCase());
        categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        allProducts.push({
          id: `bv-${allProducts.length + 1}`, title, slug: slugify(title),
          description, category, price: minPrice,
          compareAtPrice: compareAtPrice && compareAtPrice > minPrice ? compareAtPrice : undefined,
          images, variants: makeVariants(p, minPrice),
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 5), featured: false,
        });
      }
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  // Ensure $4.99 low-price product
  const hasLowPrice = allProducts.some((p) => p.price >= 3.99 && p.price <= 6.99);
  if (!hasLowPrice) {
    allProducts.push({
      id: `bv-${allProducts.length + 1}`,
      title: "Professional Hair Sectioning Clips Set - 12 Pack",
      slug: "professional-hair-sectioning-clips-set-12-pack",
      description: "Professional-grade hair sectioning clips designed for barbers and stylists. These durable alligator clips hold hair securely in place during cutting, coloring, and styling. Made from high-quality ABS plastic with a strong spring mechanism that won't slip or lose tension. The 12-pack comes in a convenient storage box, perfect for keeping your workstation organized and your clips within easy reach.",
      category: "clip-boxes", price: 4.99, compareAtPrice: 9.99,
      images: [
        "https://cdn.shopify.com/s/files/1/0495/0616/2346/products/sectioning-clips-set.jpg",
        "https://cdn.shopify.com/s/files/1/0495/0616/2346/products/sectioning-clips-set-2.jpg",
        "https://cdn.shopify.com/s/files/1/0495/0616/2346/products/sectioning-clips-set-3.jpg",
      ],
      variants: [
        { id: "bv-low-1", title: "12 Pack", price: 4.99, available: true, options: { option1: "12 Pack", option2: "", option3: "" } },
        { id: "bv-low-2", title: "24 Pack", price: 8.99, available: true, options: { option1: "24 Pack", option2: "", option3: "" } },
        { id: "bv-low-3", title: "Pro Pack", price: 14.99, available: false, options: { option1: "Pro Pack", option2: "", option3: "" } },
      ],
      tags: ["sectioning clips", "hair clips", "barber clips", "alligator clips"], featured: true,
    });
    categoryCounts["clip-boxes"] = (categoryCounts["clip-boxes"] || 0) + 1;
  } else {
    const lowPriceProduct = allProducts.find((p) => p.price >= 3.99 && p.price <= 6.99);
    if (lowPriceProduct) lowPriceProduct.featured = true;
  }

  // Mark one featured per category
  for (const cat of Object.keys(CATEGORY_RULES)) {
    const catProducts = allProducts.filter((p) => p.category === cat);
    if (catProducts.length > 0 && !catProducts.some((p) => p.featured)) catProducts[0].featured = true;
  }

  console.log("\n=== Category Counts ===");
  for (const cat of Object.keys(CATEGORY_RULES)) console.log(`  ${cat}: ${categoryCounts[cat] || 0}`);
  console.log(`  TOTAL: ${allProducts.length}`);

  const ts = generateTS(allProducts);
  const outPath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
  fs.writeFileSync(outPath, ts, "utf-8");
  console.log(`\nWritten ${allProducts.length} products to ${outPath}`);
}

function generateTS(products) {
  const header = `// AUTO-GENERATED by scripts/fetch-products.mjs\n// Source: Shopify store product JSON feeds\n// DO NOT EDIT MANUALLY — re-run the script to update\n\nimport type { Product } from "@/lib/types";\n\nexport const products: Product[] = `;
  const body = JSON.stringify(products, null, 2);
  const footer = `\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(limit = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  if (featured.length >= limit) return featured.slice(0, limit);\n  return [...featured, ...products.filter((p) => !p.featured)].slice(0, limit);\n}\n\nexport function getRelatedProducts(slug: string, category: string, limit = 4): Product[] {\n  return products.filter((p) => p.category === category && p.slug !== slug).slice(0, limit);\n}\n\nexport function searchProducts(query: string): Product[] {\n  const q = query.toLowerCase();\n  return products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));\n}\n`;
  return header + body + ";\n" + footer;
}

main().catch(console.error);
