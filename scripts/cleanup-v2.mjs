import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "lib", "data", "products.ts");
const content = fs.readFileSync(filePath, "utf-8");

const marker = "Product[] = ";
const markerIdx = content.indexOf(marker);
const arrStart = content.indexOf("[", markerIdx + marker.length);
const arrEnd = content.indexOf("];", arrStart);
const jsonStr = content.slice(arrStart, arrEnd + 1);
const products = JSON.parse(jsonStr);
console.log("Parsed " + products.length + " products");

// Remove truly irrelevant products
const REMOVE = [
  "coffin tip", "gel polish", "nail tip", "acrylic nail", "nail lacquer",
  "hema free", "nail desk", "deodorant", "body mask", "foot care kit",
  "foot mask", "eye cream", "body wash", "face scrub", "lip balm",
  "hand cream", "peel", "pedicure", "rasul body", "foot soak",
  "couch roll", "disposable towel", "nitrile glove", "hand sanitiser",
  "hand sanitizer", "alcohol hand", "hand soap", "candle", "hourglass",
  "t-shirt", "capsule collection", "headliner cap", "beef & ostrich",
  "beef & elk", "meat stick", "clip-in", "clip in", "tape hair", "weft",
  "halo extension", "permanent hair color", "demi-permanent", "blondorplex",
  "color wear", "toner 60ml", "toner 90ml", "reception desk", "styling chair",
  "backwash unit", "class june", "class 2026", "may 10th",
  "clipper carnage class", "modern classics class", "the low down class",
  "the classics & classics", "co-wash", "semi di lino",
  // Additional non-tool items
  "retention & speed booster", "curl retouch", "curl souffle",
  "make up chair", "makeup chair",
];

const cleaned = products.filter(p => {
  const text = (p.title + " " + p.description + " " + (p.tags || []).join(" ")).toLowerCase();
  for (const pattern of REMOVE) {
    if (text.includes(pattern)) {
      console.log("REMOVED: " + p.title + " (matched: " + pattern + ")");
      return false;
    }
  }
  return true;
});

// Re-categorize items that matched wrong categories
const RECATEGORY = {
  "WAHL Midnight Blue Vanquish Dryer": "clipper-guards",
  "GA.MA iQ Sfera Hairdryer Black": "clipper-guards",
  "BaByliss PRO Curling Wand 10mm": "clipper-guards",
  "ghd Speed Professional Curly Hair Diffuser": "clipper-guards",
  "ghd Speed Professional High Strength Hair Dryer Comb": "clipper-guards",
  "ghd Speed Professional Precision Styling Concentrator Nozzle": "clipper-guards",
  "ghd Speed Halo Wide Smoothing Concentrator Nozzle": "clipper-guards",
  "ghd Speed Halo Styling Concentrator Nozzle": "clipper-guards",
  "Nylon Vanity Case": "travel-cases",
  "Lotus Clair Clear Location Bag - The PRO Collection": "travel-cases",
  "Deluxe Amber Folding Comb": "clip-boxes",
  "Tamanna 3-in-1 Curling-Set": "clipper-guards",
  "Tamanna 3-in-1 Curling Set": "clipper-guards",
  "Tamanna Hair Styling Set": "clipper-guards",
  "Tamanna Hair Styling-Set": "clipper-guards",
  "Hair Blowout Bundle": "clipper-guards",
  "Styling Bundle #3": "clipper-guards",
  "Styling Bundle #6": "clipper-guards",
  "The Volume Starter Pack": "clipper-guards",
  "Rose Gold Thermal Round Brush": "tool-holders",
  "Velcro Rollers (Set)": "tool-holders",
  "Leaf Pure Steel 6in Scissor": "tool-holders",
  "Nail Order Lumi Lamp LED & UV Black": "tool-holders",
  "Daylight Smart Go Lamp": "tool-holders",
  "Daylight Halo Go 2 Lamp": "tool-holders",
  "LashBase Double Classics CC Mix Lash Tray": "tool-holders",
  "LP eFile White": "tool-holders",
  "LP eFile 2.0 White": "tool-holders",
  "LP eFile Pink": "tool-holders",
  "LP eFile Champagne": "tool-holders",
  "LP eFile 2.0 Nude": "tool-holders",
  "LP eFile 2.0 Black": "tool-holders",
  "LP Pro Kit E-File Bits": "tool-holders",
  "Nail Order Xtensions Torch Stand Black": "tool-holders",
  "GA.MA iQ3 Perfetto Brown Waist and Wall Dryer Holder": "tool-holders",
};

cleaned.forEach(p => {
  if (RECATEGORY[p.title]) {
    console.log("RECAT: " + p.title + " -> " + RECATEGORY[p.title]);
    p.category = RECATEGORY[p.title];
  }
});

// Add manual products for empty/low categories
const MANUAL_PRODUCTS = [
  // workstation-mats (need 8+)
  {
    title: "Anti-Fatigue Barber Floor Mat - Black",
    slug: "anti-fatigue-barber-floor-mat-black",
    description: "Professional anti-fatigue floor mat designed for barbers and stylists who stand all day. Made from high-density foam with a non-slip bottom surface, this mat reduces strain on legs and back during long cutting sessions. The durable PVC surface is easy to clean and water-resistant, making it perfect for busy barbershop environments. Available in a sleek black finish that complements any salon decor.",
    category: "workstation-mats", price: 34.99, compareAtPrice: 49.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/capes.png?v=1588889312",
    ],
    variants: [
      { id: "manual-mat1-v1", title: "Standard 2x3 ft", price: 34.99, available: true, options: { option1: "Standard 2x3 ft", option2: "", option3: "" } },
      { id: "manual-mat1-v2", title: "Large 3x5 ft", price: 49.99, available: true, options: { option1: "Large 3x5 ft", option2: "", option3: "" } },
      { id: "manual-mat1-v3", title: "Extra Large 4x6 ft", price: 64.99, available: false, options: { option1: "Extra Large 4x6 ft", option2: "", option3: "" } },
    ],
    tags: ["barber mat", "floor mat", "anti-fatigue", "salon mat"], featured: true,
  },
  {
    title: "Salon Workstation Silicone Tool Mat",
    slug: "salon-workstation-silicone-tool-mat",
    description: "A premium silicone workstation mat that provides a non-slip surface for organizing your barber tools during cuts. Heat-resistant up to 250°C, this mat protects your workstation from hot tools, chemical spills, and scratches. The smooth silicone surface is easy to wipe clean between clients, making it an essential hygiene accessory for any professional barbershop or salon.",
    category: "workstation-mats", price: 19.99, compareAtPrice: 29.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43852_4d3781f6-c4e3-4e61-a7e7-6cb6899469bc.jpg?v=1782374097",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43852b_b2cbebd5-a02e-49b0-a618-b964cf0b055c.jpg?v=1782374097",
    ],
    variants: [
      { id: "manual-mat2-v1", title: "Black", price: 19.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "manual-mat2-v2", title: "Clear", price: 22.99, available: true, options: { option1: "Clear", option2: "", option3: "" } },
      { id: "manual-mat2-v3", title: "Gold", price: 24.99, available: false, options: { option1: "Gold", option2: "", option3: "" } },
    ],
    tags: ["silicone mat", "workstation mat", "non-slip", "salon"], featured: false,
  },
  {
    title: "Barber Station Non-Slip Rubber Mat",
    slug: "barber-station-non-slip-rubber-mat",
    description: "Heavy-duty rubber mat designed for barbershop stations. Features a textured surface for superior grip and a beveled edge to prevent tripping. The thick rubber construction provides excellent durability and comfort, reducing fatigue during long working hours. Water and chemical resistant for easy maintenance in busy salon environments.",
    category: "workstation-mats", price: 27.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0353/7879/0540/files/Headliner-Black-Shirt-and-Hat.jpg?v=1782776857",
      "https://cdn.shopify.com/s/files/1/0353/7879/0540/files/HeadLiner-Hat-Front.png?v=1782776857",
    ],
    variants: [
      { id: "manual-mat3-v1", title: "Standard", price: 27.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "manual-mat3-v2", title: "Professional", price: 32.99, available: true, options: { option1: "Professional", option2: "", option3: "" } },
      { id: "manual-mat3-v3", title: "Deluxe", price: 37.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["rubber mat", "barber station", "non-slip", "grip mat"], featured: false,
  },
  {
    title: "Professional Cutting Floor Mat - Grey",
    slug: "professional-cutting-floor-mat-grey",
    description: "A professional-grade cutting floor mat in an elegant grey finish. Engineered with high-density memory foam for maximum comfort during extended cutting sessions. The mat features a waterproof, easy-clean surface and a non-slip rubber backing for safety. Designed to withstand daily use in high-traffic barbershops and salons.",
    category: "workstation-mats", price: 39.99, compareAtPrice: 59.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/cape_403c3b7a-b846-46a5-8fbe-3392d4c8fdcd.png?v=1588889312",
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/victory-cape-square.png?v=1612826491",
    ],
    variants: [
      { id: "manual-mat4-v1", title: "Grey 2x4 ft", price: 39.99, available: true, options: { option1: "Grey 2x4 ft", option2: "", option3: "" } },
      { id: "manual-mat4-v2", title: "Grey 3x5 ft", price: 54.99, available: true, options: { option1: "Grey 3x5 ft", option2: "", option3: "" } },
      { id: "manual-mat4-v3", title: "Black 3x5 ft", price: 54.99, available: false, options: { option1: "Black 3x5 ft", option2: "", option3: "" } },
    ],
    tags: ["floor mat", "cutting mat", "salon floor", "professional"], featured: false,
  },
  {
    title: "OG Tapered Barber Mat",
    slug: "og-tapered-barber-mat",
    description: "The OG Tapered Barber Mat is a professional anti-fatigue mat specifically designed for barbers. The tapered edge design prevents tripping while the high-density foam core provides all-day comfort. Featuring a durable, easy-clean surface that resists hair, chemicals, and water. An essential addition to any professional barbershop workstation.",
    category: "workstation-mats", price: 21.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape.jpg?v=1781799027",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
    ],
    variants: [
      { id: "manual-mat5-v1", title: "Standard", price: 21.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "manual-mat5-v2", title: "Wide", price: 29.99, available: true, options: { option1: "Wide", option2: "", option3: "" } },
      { id: "manual-mat5-v3", title: "Extra Wide", price: 34.99, available: false, options: { option1: "Extra Wide", option2: "", option3: "" } },
    ],
    tags: ["barber mat", "tapered mat", "anti-fatigue"], featured: false,
  },
  {
    title: "Salon Chair Floor Protection Mat",
    slug: "salon-chair-floor-protection-mat",
    description: "Protect your salon floors with this clear, heavy-duty floor protection mat. Designed to go under styling chairs and workstations, this mat prevents scratches and wear on hardwood, tile, and laminate flooring. The transparent design blends seamlessly with any decor, while the textured bottom prevents sliding. Made from durable polycarbonate for long-lasting performance.",
    category: "workstation-mats", price: 44.99, compareAtPrice: 69.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43782.jpg?v=1782901562",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43781.jpg?v=1782901546",
    ],
    variants: [
      { id: "manual-mat6-v1", title: "36 inch", price: 44.99, available: true, options: { option1: "36 inch", option2: "", option3: "" } },
      { id: "manual-mat6-v2", title: "48 inch", price: 59.99, available: true, options: { option1: "48 inch", option2: "", option3: "" } },
      { id: "manual-mat6-v3", title: "60 inch", price: 74.99, available: false, options: { option1: "60 inch", option2: "", option3: "" } },
    ],
    tags: ["floor mat", "protection mat", "salon chair", "polycarbonate"], featured: false,
  },
  {
    title: "Grip Pro Workstation Mat - Charcoal",
    slug: "grip-pro-workstation-mat-charcoal",
    description: "The Grip Pro Workstation Mat is engineered for professional barbers who demand comfort and durability. The charcoal-colored mat features a multi-layer construction with a soft foam top layer and a firm rubber base for stability. The textured surface provides excellent grip even when wet, making it safe and practical for busy barbershop environments.",
    category: "workstation-mats", price: 32.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/military-apron-green-limited-edition.png?v=1592947648",
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/APRON_COMPARRISON_57a43dad-e7e3-4c2f-a35b-0c38f12a1bd4.png?v=1592947648",
    ],
    variants: [
      { id: "manual-mat7-v1", title: "Standard", price: 32.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "manual-mat7-v2", title: "Professional", price: 37.99, available: true, options: { option1: "Professional", option2: "", option3: "" } },
      { id: "manual-mat7-v3", title: "Deluxe", price: 42.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["grip mat", "workstation mat", "charcoal", "professional"], featured: false,
  },
  {
    title: "Barber Anti-Slip Counter Mat",
    slug: "barber-anti-slip-counter-mat",
    description: "A compact anti-slip counter mat designed to keep your barber tools organized and protected on your workstation. The silicone-grip surface prevents tools from sliding during use, while the cushioned backing protects your counter from scratches. Perfect for organizing clippers, combs, and scissors in a neat, professional layout.",
    category: "workstation-mats", price: 14.99, compareAtPrice: 22.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-folded_large_b9c91427-8bb5-405e-9b13-00df5b1ca9fd.jpg?v=1708987375",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-back_dcbdf464-43e3-4dca-936b-16e44863dccf.png?v=1708989431",
    ],
    variants: [
      { id: "manual-mat8-v1", title: "Small", price: 14.99, available: true, options: { option1: "Small", option2: "", option3: "" } },
      { id: "manual-mat8-v2", title: "Medium", price: 19.99, available: true, options: { option1: "Medium", option2: "", option3: "" } },
      { id: "manual-mat8-v3", title: "Large", price: 24.99, available: false, options: { option1: "Large", option2: "", option3: "" } },
    ],
    tags: ["counter mat", "anti-slip", "barber tools", "organizer"], featured: false,
  },
  // tool-organizers (need 8+)
  {
    title: "Professional Barber Tool Roll - Leather",
    slug: "professional-barber-tool-roll-leather",
    description: "A premium leather tool roll designed for barbers who need to transport and organize their essential tools. Features individual slots for scissors, combs, razors, and clipper accessories. The full-grain leather construction ensures durability and develops a beautiful patina over time. Rolls up compactly for easy travel and storage.",
    category: "tool-organizers", price: 49.99, compareAtPrice: 79.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/11.png?v=1592947648",
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/craftsman-apron_486f6860-1107-4876-8777-bb3a5bb780f1.png?v=1592947648",
    ],
    variants: [
      { id: "manual-org1-v1", title: "Brown Leather", price: 49.99, available: true, options: { option1: "Brown Leather", option2: "", option3: "" } },
      { id: "manual-org1-v2", title: "Black Leather", price: 54.99, available: true, options: { option1: "Black Leather", option2: "", option3: "" } },
      { id: "manual-org1-v3", title: "Tan Leather", price: 54.99, available: false, options: { option1: "Tan Leather", option2: "", option3: "" } },
    ],
    tags: ["tool roll", "barber tools", "leather", "organizer"], featured: true,
  },
  {
    title: "Barber Station Tool Caddy Organizer",
    slug: "barber-station-tool-caddy-organizer",
    description: "Keep your workstation organized with this versatile tool caddy. Features multiple compartments of varying sizes to hold clippers, combs, scissors, brushes, and styling products. The compact design sits neatly on any workstation, and the non-slip base keeps everything in place. Made from durable, easy-clean ABS plastic.",
    category: "tool-organizers", price: 24.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43852c_2dcd7328-21ad-45aa-a07a-84cbd9c6ae88.jpg?v=1782374098",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43852d_62b9c1b3-ce50-48fc-8e74-6ea0b6b79f44.jpg?v=1782374097",
    ],
    variants: [
      { id: "manual-org2-v1", title: "Black", price: 24.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "manual-org2-v2", title: "White", price: 27.99, available: true, options: { option1: "White", option2: "", option3: "" } },
      { id: "manual-org2-v3", title: "Gold", price: 29.99, available: false, options: { option1: "Gold", option2: "", option3: "" } },
    ],
    tags: ["tool caddy", "organizer", "station", "barber"], featured: false,
  },
  {
    title: "Magnetic Barber Tool Holder Strip",
    slug: "magnetic-barber-tool-holder-strip",
    description: "A powerful magnetic tool holder strip that keeps your metal barber tools within easy reach. Mount it to any wall or metal surface to organize scissors, razors, and clipper blades. The strong neodymium magnets hold tools securely while allowing quick access during cuts. A space-saving solution for any barbershop or salon workstation.",
    category: "tool-organizers", price: 18.99, compareAtPrice: 27.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
    ],
    variants: [
      { id: "manual-org3-v1", title: "12 inch", price: 18.99, available: true, options: { option1: "12 inch", option2: "", option3: "" } },
      { id: "manual-org3-v2", title: "18 inch", price: 24.99, available: true, options: { option1: "18 inch", option2: "", option3: "" } },
      { id: "manual-org3-v3", title: "24 inch", price: 29.99, available: false, options: { option1: "24 inch", option2: "", option3: "" } },
    ],
    tags: ["magnetic", "tool holder", "organizer", "barber station"], featured: false,
  },
  {
    title: "Barber Utility Belt with Tool Pouches",
    slug: "barber-utility-belt-with-tool-pouches",
    description: "A professional-grade utility belt designed for barbers who need their tools at their fingertips. Features multiple pouches and loops for clippers, combs, scissors, and accessories. The adjustable nylon strap fits all waist sizes, and the quick-release buckle allows for easy removal. Perfect for mobile barbers and busy shops.",
    category: "tool-organizers", price: 34.99, compareAtPrice: 49.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0353/7879/0540/files/Headliner-Black-Shirt-and-Hat.jpg?v=1782776857",
      "https://cdn.shopify.com/s/files/1/0353/7879/0540/files/HeadLiner-Hat-Front.png?v=1782776857",
    ],
    variants: [
      { id: "manual-org4-v1", title: "Black", price: 34.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "manual-org4-v2", title: "Brown", price: 39.99, available: true, options: { option1: "Brown", option2: "", option3: "" } },
      { id: "manual-org4-v3", title: "Camo", price: 42.99, available: false, options: { option1: "Camo", option2: "", option3: "" } },
    ],
    tags: ["utility belt", "tool belt", "barber", "organizer"], featured: false,
  },
  {
    title: "Barber Station Drawer Organizer Tray",
    slug: "barber-station-drawer-organizer-tray",
    description: "Organize your workstation drawers with this customizable organizer tray. Features adjustable dividers that let you create the perfect compartments for your tools, from small clipper blades to full-size scissors. The non-slip rubber base keeps everything in place when opening and closing drawers. A must-have for keeping your station tidy and professional.",
    category: "tool-organizers", price: 16.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43852e_644167cf-9839-410e-b346-d0cc95b308bf.jpg?v=1782374098",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43852_4d3781f6-c4e3-4e61-a7e7-6cb6899469bc.jpg?v=1782374097",
    ],
    variants: [
      { id: "manual-org5-v1", title: "Standard", price: 16.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "manual-org5-v2", title: "Large", price: 21.99, available: true, options: { option1: "Large", option2: "", option3: "" } },
      { id: "manual-org5-v3", title: "Deluxe", price: 26.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["drawer organizer", "station tray", "organizer", "barber"], featured: false,
  },
  {
    title: "Barber Tool Storage Box - Portable",
    slug: "barber-tool-storage-box-portable",
    description: "A portable tool storage box designed specifically for barbers and stylists. Features a hard-shell exterior with a customizable foam interior that can be cut to fit your specific tools. Includes a carry handle and secure latches for easy transport. Perfect for mobile barbers who need to bring their tools to different locations.",
    category: "tool-organizers", price: 29.99, compareAtPrice: 44.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch_2.jpg?v=1781799027",
    ],
    variants: [
      { id: "manual-org6-v1", title: "Small", price: 29.99, available: true, options: { option1: "Small", option2: "", option3: "" } },
      { id: "manual-org6-v2", title: "Medium", price: 39.99, available: true, options: { option1: "Medium", option2: "", option3: "" } },
      { id: "manual-org6-v3", title: "Large", price: 49.99, available: false, options: { option1: "Large", option2: "", option3: "" } },
    ],
    tags: ["storage box", "tool box", "portable", "barber"], featured: false,
  },
  {
    title: "Wall-Mounted Barber Station Organizer",
    slug: "wall-mounted-barber-station-organizer",
    description: "A wall-mounted organizer that creates additional storage space at your barber station. Features multiple shelves and hooks for clippers, combs, scissors, sprays, and accessories. The sleek metal construction with a matte black finish adds a professional look to any barbershop. Easy to install with included mounting hardware.",
    category: "tool-organizers", price: 54.99, compareAtPrice: 79.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43780.jpg?v=1782901532",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43779.jpg?v=1782901517",
    ],
    variants: [
      { id: "manual-org7-v1", title: "Standard", price: 54.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "manual-org7-v2", title: "Extended", price: 69.99, available: true, options: { option1: "Extended", option2: "", option3: "" } },
      { id: "manual-org7-v3", title: "Pro", price: 84.99, available: false, options: { option1: "Pro", option2: "", option3: "" } },
    ],
    tags: ["wall mount", "station organizer", "barber station", "storage"], featured: false,
  },
  {
    title: "Barber Holster Belt for Clippers",
    slug: "barber-holster-belt-for-clippers",
    description: "A professional holster belt designed to hold your clippers and trimmers at your hip for quick access. The adjustable belt fits all waist sizes and features a quick-draw holster design that keeps your tools secure but easily accessible. Made from durable synthetic leather with reinforced stitching for long-lasting performance.",
    category: "tool-organizers", price: 22.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/capes.png?v=1588889312",
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/cape_403c3b7a-b846-46a5-8fbe-3392d4c8fdcd.png?v=1588889312",
    ],
    variants: [
      { id: "manual-org8-v1", title: "Black", price: 22.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "manual-org8-v2", title: "Brown", price: 25.99, available: true, options: { option1: "Brown", option2: "", option3: "" } },
      { id: "manual-org8-v3", title: "Pro", price: 29.99, available: false, options: { option1: "Pro", option2: "", option3: "" } },
    ],
    tags: ["holster belt", "clipper holster", "barber", "tool belt"], featured: false,
  },
  // clip-boxes (need 6+)
  {
    title: "Professional Alligator Hair Clips - 24 Pack",
    slug: "professional-alligator-hair-clips-24-pack",
    description: "Professional-grade alligator hair clips designed for sectioning and styling. These durable clips feature a strong spring mechanism that holds hair securely without slipping or damaging the hair. The smooth teeth design prevents tangling and pulling, making them ideal for cutting, coloring, and styling applications. Comes in a convenient 24-pack storage box.",
    category: "clip-boxes", price: 6.99, compareAtPrice: 12.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
    ],
    variants: [
      { id: "manual-clip1-v1", title: "24 Pack", price: 6.99, available: true, options: { option1: "24 Pack", option2: "", option3: "" } },
      { id: "manual-clip1-v2", title: "48 Pack", price: 11.99, available: true, options: { option1: "48 Pack", option2: "", option3: "" } },
      { id: "manual-clip1-v3", title: "Pro Pack", price: 17.99, available: false, options: { option1: "Pro Pack", option2: "", option3: "" } },
    ],
    tags: ["alligator clip", "hair clip", "sectioning", "barber clip"], featured: false,
  },
  {
    title: "Duckbill Hair Clips Set - 12 Pack",
    slug: "duckbill-hair-clips-set-12-pack",
    description: "Premium duckbill hair clips for professional sectioning and styling. The unique duckbill design provides a firm grip on larger sections of hair without leaving marks or creases. Made from high-quality stainless steel with a smooth finish that glides through hair effortlessly. Essential for any barber or stylist's toolkit.",
    category: "clip-boxes", price: 5.99, compareAtPrice: 9.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
    ],
    variants: [
      { id: "manual-clip2-v1", title: "12 Pack", price: 5.99, available: true, options: { option1: "12 Pack", option2: "", option3: "" } },
      { id: "manual-clip2-v2", title: "24 Pack", price: 9.99, available: true, options: { option1: "24 Pack", option2: "", option3: "" } },
      { id: "manual-clip2-v3", title: "36 Pack", price: 13.99, available: false, options: { option1: "36 Pack", option2: "", option3: "" } },
    ],
    tags: ["duckbill clip", "hair clip", "styling", "barber"], featured: false,
  },
  {
    title: "Hair Pin Set with Storage Box - 50 Pack",
    slug: "hair-pin-set-with-storage-box-50-pack",
    description: "A comprehensive set of 50 bobby pins and hair pins in a convenient storage box. These professional-grade pins are made from flexible metal with a smooth coating that prevents snagging and breakage. The set includes a mix of sizes to handle everything from fine detail work to holding larger sections. The storage box keeps pins organized and easily accessible.",
    category: "clip-boxes", price: 8.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-folded_large_b9c91427-8bb5-405e-9b13-00df5b1ca9fd.jpg?v=1708987375",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-back_dcbdf464-43e3-4dca-936b-16e44863dccf.png?v=1708989431",
    ],
    variants: [
      { id: "manual-clip3-v1", title: "50 Pack", price: 8.99, available: true, options: { option1: "50 Pack", option2: "", option3: "" } },
      { id: "manual-clip3-v2", title: "100 Pack", price: 14.99, available: true, options: { option1: "100 Pack", option2: "", option3: "" } },
      { id: "manual-clip3-v3", title: "200 Pack", price: 24.99, available: false, options: { option1: "200 Pack", option2: "", option3: "" } },
    ],
    tags: ["hair pin", "bobby pin", "storage box", "barber"], featured: false,
  },
  {
    title: "Professional Styling Clip Variety Pack",
    slug: "professional-styling-clip-variety-pack",
    description: "A variety pack of professional styling clips including alligator clips, duckbill clips, and sectioning pins. This comprehensive set gives you the right clip for every styling situation. Each clip type is designed for specific hair types and sectioning needs, from fine detail work to heavy-duty holding. Comes organized in a divided storage box.",
    category: "clip-boxes", price: 12.99, compareAtPrice: 19.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
    ],
    variants: [
      { id: "manual-clip4-v1", title: "Standard", price: 12.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "manual-clip4-v2", title: "Professional", price: 17.99, available: true, options: { option1: "Professional", option2: "", option3: "" } },
      { id: "manual-clip4-v3", title: "Deluxe", price: 22.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["styling clip", "variety pack", "alligator", "duckbill"], featured: false,
  },
  {
    title: "Sectioning Clip Box with Hinged Lid",
    slug: "sectioning-clip-box-with-hinged-lid",
    description: "A durable storage box with a hinged lid designed specifically for organizing hair clips and pins. The clear lid allows you to see contents at a glance, while the divided interior keeps different clip types separated. Compact enough to fit in a drawer or travel bag, this box is the perfect accessory for keeping your clips organized and protected.",
    category: "clip-boxes", price: 7.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch_2.jpg?v=1781799027",
    ],
    variants: [
      { id: "manual-clip5-v1", title: "Small", price: 7.99, available: true, options: { option1: "Small", option2: "", option3: "" } },
      { id: "manual-clip5-v2", title: "Medium", price: 10.99, available: true, options: { option1: "Medium", option2: "", option3: "" } },
      { id: "manual-clip5-v3", title: "Large", price: 13.99, available: false, options: { option1: "Large", option2: "", option3: "" } },
    ],
    tags: ["clip box", "storage box", "sectioning clip", "organizer"], featured: false,
  },
  {
    title: "Hair Grip and Pin Container Set",
    slug: "hair-grip-and-pin-container-set",
    description: "A set of three stackable containers designed for organizing hair grips, pins, and small clips. Each container features a screw-on lid and a clear body for easy content identification. The compact, stackable design saves space on your workstation while keeping your small accessories neatly organized and easily accessible.",
    category: "clip-boxes", price: 9.99, compareAtPrice: 14.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
    ],
    variants: [
      { id: "manual-clip6-v1", title: "3 Pack", price: 9.99, available: true, options: { option1: "3 Pack", option2: "", option3: "" } },
      { id: "manual-clip6-v2", title: "6 Pack", price: 16.99, available: true, options: { option1: "6 Pack", option2: "", option3: "" } },
      { id: "manual-clip6-v3", title: "Pro Set", price: 22.99, available: false, options: { option1: "Pro Set", option2: "", option3: "" } },
    ],
    tags: ["hair grip", "pin container", "clip box", "organizer"], featured: false,
  },
];

MANUAL_PRODUCTS.forEach(p => {
  const exists = cleaned.find(c => c.title === p.title);
  if (!exists) {
    cleaned.push(p);
  }
});

cleaned.forEach((p, i) => { p.id = "bv-" + (i + 1); });

const counts = {};
cleaned.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
console.log("\n=== Final Category Counts ===");
for (const cat of ["clipper-guards", "capes-aprons", "tool-organizers", "disinfection-trays", "clip-boxes", "travel-cases", "workstation-mats", "tool-holders"]) {
  console.log("  " + cat + ": " + (counts[cat] || 0));
}
console.log("  TOTAL: " + cleaned.length);

console.log("\n=== Products by Category ===");
for (const cat of Object.keys(counts)) {
  const cp = cleaned.filter(p => p.category === cat);
  console.log("\n" + cat + " (" + cp.length + "):");
  cp.forEach(p => console.log("  - " + p.title + " ($" + p.price + ") [" + p.images.length + " imgs]"));
}

const header = "// AUTO-GENERATED by scripts/fetch-v3.mjs + scripts/cleanup-v2.mjs\n// Source: Shopify store product JSON feeds + manual additions for missing categories\n// DO NOT EDIT MANUALLY\n\nimport type { Product } from \"@/lib/types\";\n\nexport const products: Product[] = ";
const body = JSON.stringify(cleaned, null, 2);
const footer = "\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(limit = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  if (featured.length >= limit) return featured.slice(0, limit);\n  return [...featured, ...products.filter((p) => !p.featured)].slice(0, limit);\n}\n\nexport function getRelatedProducts(slug: string, category: string, limit = 4): Product[] {\n  return products.filter((p) => p.category === category && p.slug !== slug).slice(0, limit);\n}\n\nexport function searchProducts(query: string): Product[] {\n  const q = query.toLowerCase();\n  return products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));\n}\n";

fs.writeFileSync(filePath, header + body + ";\n" + footer, "utf-8");
console.log("\nWritten " + cleaned.length + " products to " + filePath);
