const stores = [
  "https://www.salonsdirect.com",
  "https://www.suavecito.com",
  "https://www.victorybarber.com",
  "https://www.beardbrand.com",
];
const query = (process.argv.slice(2).join(" ") || "barber mat").toLowerCase();

async function main() {
  for (const store of stores) {
    try {
      const response = await fetch(`${store}/products.json?limit=250`, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) continue;
      const { products = [] } = await response.json();
      for (const product of products) {
        const searchable = `${product.title} ${product.product_type} ${product.tags}`.toLowerCase();
        if (searchable.includes(query) && product.images?.length >= 2) {
          console.log(`${store}\t${product.title}\t${product.images.length} images`);
        }
      }
    } catch {
      // A source being unavailable must not block results from other stores.
    }
  }
}

main();
