const STORES = [
  "https://www.salonsdirect.com",
  "https://www.suavecito.com",
  "https://www.victorybarber.com",
  "https://www.uppercutdeluxe.com",
  "https://www.reuzel.com",
  "https://www.honestamish.com",
  "https://www.beardbrand.com",
  "https://www.groominglounge.com",
];

const SEARCH = {
  "workstation-mats": ["mat", "anti-slip", "non-slip", "floor", "silicone mat", "rubber mat", "grip mat", "counter mat", "barber mat", "salon mat"],
  "tool-organizers": ["organizer", "tool roll", "tool bag", "caddy", "station", "trolley", "storage", "tool box", "utility belt", "holster belt", "tool belt", "drawer"],
  "clip-boxes": ["clip", "pin", "alligator", "duckbill", "sectioning", "hair grip", "bobby pin", "hair pin", "styling clip", "barber clip"],
};

async function main() {
  for (const storeUrl of STORES) {
    for (let pg = 1; pg <= 5; pg++) {
      let products;
      try {
        const res = await fetch(`${storeUrl}/products.json?limit=250&page=${pg}`, {
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: AbortSignal.timeout(20000),
        });
        if (!res.ok) break;
        const data = await res.json();
        products = data.products || [];
        if (products.length === 0) break;
      } catch { break; }

      for (const p of products) {
        const text = (p.title + " " + (p.product_type || "") + " " + (p.tags || "") + " " + (p.body_html || "")).toLowerCase().replace(/<[^>]+>/g, " ");
        const imgs = (p.images || []).filter(i => i.src && i.src.includes("cdn.shopify.com")).map(i => i.src);
        const prices = (p.variants || []).map(v => parseFloat(v.price)).filter(pr => pr > 0 && !isNaN(pr));
        const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
        
        for (const [cat, keywords] of Object.entries(SEARCH)) {
          for (const kw of keywords) {
            if (text.includes(kw) && imgs.length >= 2 && minPrice >= 3.99) {
              // Exclude non-tool items
              const exclude = ["nail", "gel polish", "coffin", "extension", "clip-in", "deodorant", "shampoo", "conditioner", "serum", "cream", "color", "dye", "mask", "treatment", "toner", "candle", "t-shirt", "apparel", "glove", "towel", "couch roll", "sanitiser", "sanitizer", "class ", "course", "beef", "food", "body wash", "face", "skin", "eye", "lip", "foot care", "pedicure"];
              let isExcluded = false;
              for (const ex of exclude) { if (text.includes(ex)) { isExcluded = true; break; } }
              if (isExcluded) continue;
              
              console.log(`[${cat}] ${p.title} | $${minPrice} | ${imgs.length} imgs | ${storeUrl.split("/")[2]} p${pg}`);
              console.log(`  img1: ${imgs[0]}`);
              break;
            }
          }
        }
      }
      await new Promise(r => setTimeout(r, 300));
    }
  }
}

main().catch(console.error);
