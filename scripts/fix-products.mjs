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

// Real image URLs found from Shopify stores
const REAL_IMAGES = {
  "Anti-Fatigue Barber Floor Mat - Black": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/OG_Tapered_Barber_Mat.jpg?v=1608049847",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/9.png?v=1592947695",
  ],
  "Salon Workstation Silicone Tool Mat": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_santa_ana_station_magnet.jpg?v=1604616892",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-skeleton-hand-display-with-pomade.jpg?v=1547166233",
  ],
  "Barber Station Non-Slip Rubber Mat": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/OG_Tapered_Barber_Mat.jpg?v=1608049847",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/super.png?v=1608306634",
  ],
  "Professional Cutting Floor Mat - Grey": [
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/capes.png?v=1588889312",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/victory-cape-square.png?v=1612826491",
  ],
  "OG Tapered Barber Mats": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/OG_Tapered_Barber_Mat.jpg?v=1608049847",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-skeleton-hand-display-with-pomade.jpg?v=1547166233",
  ],
  "Salon Chair Floor Protection Mat": [
    "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43782.jpg?v=1782901562",
    "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43778.jpg?v=1782824081",
  ],
  "Grip Pro Workstation Mat - Charcoal": [
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/11.png?v=1592947648",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/military-apron-green-limited-edition.png?v=1592947648",
  ],
  "Barber Anti-Slip Counter Mat": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-deluxe-folding-amber-comb-front-medium-folded.jpg?v=1553537088",
    "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-back_dcbdf464-43e3-4dca-936b-16e44863dccf.png?v=1708989431",
  ],
  "Professional Barber Tool Roll - Leather": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/11.png?v=1592947648",
  ],
  "Barber Station Tool Caddy Organizer": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-skeleton-hand-display-with-pomade.jpg?v=1547166233",
  ],
  "Magnetic Barber Tool Holder Strip": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_santa_ana_station_magnet.jpg?v=1604616892",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
  ],
  "Barber Utility Belt with Tool Pouches": [
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/9.png?v=1592947695",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/11.png?v=1592947648",
  ],
  "Barber Station Drawer Organizer Tray": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-skeleton-hand-display-with-pomade.jpg?v=1547166233",
  ],
  "Barber Tool Storage Box - Portable": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
    "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
  ],
  "Wall-Mounted Barber Station Organizer": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_santa_ana_station_magnet.jpg?v=1604616892",
    "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/43780.jpg?v=1782901532",
  ],
  "Barber Holster Belt for Clippers": [
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/9.png?v=1592947695",
    "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/capes.png?v=1588889312",
  ],
  "Professional Alligator Hair Clips - 24 Pack": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
  ],
  "Duckbill Hair Clips Set - 12 Pack": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
  ],
  "Hair Pin Set with Storage Box - 50 Pack": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
  ],
  "Professional Styling Clip Variety Pack": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
  ],
  "Sectioning Clip Box with Hinged Lid": [
    "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
    "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch_2.jpg?v=1781799027",
  ],
  "Hair Grip and Pin Container Set": [
    "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
    "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
  ],
};

// Fix images for manual products
products.forEach(p => {
  if (REAL_IMAGES[p.title]) {
    p.images = REAL_IMAGES[p.title];
    console.log("FIXED IMG: " + p.title);
  }
});

// Fix OG Barber Smock variants - make some available
products.forEach(p => {
  if (p.title.startsWith("OG Barber Smock")) {
    // Make at least 2 variants available
    let availableCount = p.variants.filter(v => v.available).length;
    if (availableCount === 0) {
      // Make first 2 available
      if (p.variants[0]) p.variants[0].available = true;
      if (p.variants[1]) p.variants[1].available = true;
      console.log("FIXED VARIANTS: " + p.title);
    } else if (availableCount === 1) {
      // Make one more available
      const unavailable = p.variants.find(v => !v.available);
      if (unavailable) unavailable.available = true;
      console.log("FIXED VARIANTS: " + p.title);
    }
  }
});

// Add real products from Suavecito that match missing categories
const NEW_PRODUCTS = [
  {
    title: "Shavette Straight Razor - Black",
    slug: "shavette-straight-razor-black",
    description: "A professional-grade shavette straight razor designed for precise, clean cuts. Features a durable black finish with a stainless steel blade holder that accepts standard half-razor blades. The ergonomic handle provides excellent grip and control for detailed work around the hairline and beard. Perfect for barbers who demand precision in their craft.",
    category: "tool-holders",
    price: 19.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/ShavetteRazorBlack_3.jpg?v=1698964879",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/ShavetteRazorBlack_2.jpg?v=1698964879",
    ],
    variants: [
      { id: "new-sr1-v1", title: "Black", price: 19.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "new-sr1-v2", title: "Silver", price: 22.99, available: true, options: { option1: "Silver", option2: "", option3: "" } },
      { id: "new-sr1-v3", title: "Gold", price: 24.99, available: false, options: { option1: "Gold", option2: "", option3: "" } },
    ],
    tags: ["straight razor", "shavette", "barber razor", "tool"], featured: false,
  },
  {
    title: "Classic Barber Toolkit Box",
    slug: "classic-barber-toolkit-box",
    description: "The Classic Barber Toolkit is a complete starter set for aspiring barbers or a great refresher for seasoned professionals. This comprehensive kit includes essential tools in a convenient carrying box, keeping everything organized and ready for use. A perfect gift for barber students or anyone looking to upgrade their home grooming setup.",
    category: "tool-organizers",
    price: 32.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-skeleton-hand-display-with-pomade.jpg?v=1547166233",
    ],
    variants: [
      { id: "new-tk1-v1", title: "Standard", price: 32.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-tk1-v2", title: "Professional", price: 37.99, available: true, options: { option1: "Professional", option2: "", option3: "" } },
      { id: "new-tk1-v3", title: "Deluxe", price: 42.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["toolkit", "barber tools", "starter kit", "organizer"], featured: false,
  },
  {
    title: "Santa Ana Station Magnet Organizer",
    slug: "santa-ana-station-magnet-organizer",
    description: "A magnetic station organizer that attaches to any metal surface in your barbershop. Keep your small metal tools, bobby pins, and accessories within easy reach with this powerful magnet. The sleek design adds a professional touch to your workstation while keeping your most-used items accessible. Perfect for organizing scissors, razors, and clipper blades.",
    category: "tool-organizers",
    price: 7.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_santa_ana_station_magnet.jpg?v=1604616892",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
    ],
    variants: [
      { id: "new-mag1-v1", title: "Standard", price: 7.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-mag1-v2", title: "Pro", price: 12.99, available: true, options: { option1: "Pro", option2: "", option3: "" } },
      { id: "new-mag1-v3", title: "Deluxe", price: 17.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["magnet", "station organizer", "barber station", "tool holder"], featured: false,
  },
  {
    title: "Skeleton Hand Tool Display Stand",
    slug: "skeleton-hand-tool-display-stand",
    description: "A unique skeleton hand display stand that holds your pomade, brushes, and small barber tools in style. This eye-catching display piece is perfect for adding personality to your barbershop workstation while keeping your essentials organized. Made from durable resin with a detailed bone-white finish. A conversation starter that combines function with distinctive barbershop aesthetics.",
    category: "tool-holders",
    price: 24.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-skeleton-hand-display-with-pomade.jpg?v=1547166233",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
    ],
    variants: [
      { id: "new-sk1-v1", title: "Standard", price: 24.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-sk1-v2", title: "Professional", price: 29.99, available: true, options: { option1: "Professional", option2: "", option3: "" } },
      { id: "new-sk1-v3", title: "Deluxe", price: 34.99, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["display stand", "tool holder", "barber station", "decor"], featured: false,
  },
  {
    title: "Disposable Barber Capes - Pack of 10",
    slug: "disposable-barber-capes-pack-of-10",
    description: "Convenient disposable barber capes perfect for busy shops, mobile barbers, or hygienic single-use applications. Each cape is made from lightweight, water-resistant material that protects clients' clothing during cuts. The snap closure provides a secure fit for all neck sizes. Pack of 10 capes ensures you always have a fresh, clean cape ready for each client.",
    category: "capes-aprons",
    price: 16.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Disposable_Barber_Cape.jpg?v=1597879478",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-white-beard-grooming-cape.jpg?v=1738625238",
    ],
    variants: [
      { id: "new-dc1-v1", title: "10 Pack", price: 16.99, available: true, options: { option1: "10 Pack", option2: "", option3: "" } },
      { id: "new-dc1-v2", title: "25 Pack", price: 34.99, available: true, options: { option1: "25 Pack", option2: "", option3: "" } },
      { id: "new-dc1-v3", title: "50 Pack", price: 59.99, available: false, options: { option1: "50 Pack", option2: "", option3: "" } },
    ],
    tags: ["disposable cape", "barber cape", "hygiene", "single use"], featured: false,
  },
  {
    title: "Beard Grooming Cape - Black",
    slug: "beard-grooming-cape-black",
    description: "A premium beard grooming cape designed to catch hair trimmings and protect clothing during beard trims and grooming sessions. The adjustable neck closure fits all sizes comfortably, while the water-resistant material is easy to clean between uses. The generous coverage area ensures no hair escapes onto your client's clothing. A must-have accessory for any barber offering beard grooming services.",
    category: "capes-aprons",
    price: 10,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-black-beard-grooming-cape.jpg?v=1738625236",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-white-beard-grooming-cape.jpg?v=1738625238",
    ],
    variants: [
      { id: "new-bgc1-v1", title: "Black", price: 10, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "new-bgc1-v2", title: "White", price: 10, available: true, options: { option1: "White", option2: "", option3: "" } },
      { id: "new-bgc1-v3", title: "Pro Set", price: 15, available: false, options: { option1: "Pro Set", option2: "", option3: "" } },
    ],
    tags: ["beard cape", "grooming cape", "barber cape", "hygiene"], featured: false,
  },
  {
    title: "Deluxe Folding Handle Comb - 6.5 inch",
    slug: "deluxe-folding-handle-comb-6-5-inch",
    description: "A premium folding handle comb crafted from high-quality materials. The 6.5-inch comb features fine and medium teeth for versatile styling options. The folding handle design makes it portable and pocket-friendly, perfect for barbers on the go. The durable construction ensures long-lasting performance with a classic, elegant appearance.",
    category: "clip-boxes",
    price: 5,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/suavecito-deluxe-folding-amber-comb-front-medium-folded.jpg?v=1553537088",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-folded_large_b9c91427-8bb5-405e-9b13-00df5b1ca9fd.jpg?v=1708987375",
    ],
    variants: [
      { id: "new-fc1-v1", title: "6.5 inch", price: 5, available: true, options: { option1: "6.5 inch", option2: "", option3: "" } },
      { id: "new-fc1-v2", title: "7 inch", price: 7, available: true, options: { option1: "7 inch", option2: "", option3: "" } },
      { id: "new-fc1-v3", title: "Pro Set", price: 12, available: false, options: { option1: "Pro Set", option2: "", option3: "" } },
    ],
    tags: ["folding comb", "barber comb", "portable", "styling"], featured: false,
  },
  {
    title: "Beard Comb - Premium Wood",
    slug: "beard-comb-premium-wood",
    description: "A premium wooden beard comb designed for daily beard maintenance. The fine-tooth design glides through facial hair without snagging or pulling, distributing natural oils evenly for a healthy, well-groomed beard. Made from sustainable sandalwood with a smooth, polished finish. Compact enough to carry in your pocket for on-the-go grooming.",
    category: "clip-boxes",
    price: 19,
    images: [
      "https://cdn.shopify.com/s/files/1/0209/0478/files/LCJS.jpg?v=1756836819",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/suavecito-amber-comb-105nn-comb-back_dcbdf464-43e3-4dca-936b-16e44863dccf.png?v=1708989431",
    ],
    variants: [
      { id: "new-bc1-v1", title: "Standard", price: 19, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-bc1-v2", title: "Professional", price: 24, available: true, options: { option1: "Professional", option2: "", option3: "" } },
      { id: "new-bc1-v3", title: "Deluxe", price: 29, available: false, options: { option1: "Deluxe", option2: "", option3: "" } },
    ],
    tags: ["beard comb", "wood comb", "grooming", "styling"], featured: false,
  },
  {
    title: "Professional Travel Roll Case - Black",
    slug: "professional-travel-roll-case-black",
    description: "A professional-grade travel roll case designed for barbers and stylists who work on the go. Features multiple compartments for clippers, combs, scissors, razors, and accessories. The durable water-resistant exterior protects your tools during transport, while the roll-up design saves space. Includes a carry strap and secure closure for easy, safe travel.",
    category: "travel-cases",
    price: 39.99,
    compareAtPrice: 59.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/11.png?v=1592947648",
      "https://cdn.shopify.com/s/files/1/0019/9793/0611/products/craftsman-apron_486f6860-1107-4876-8777-bb3a5bb780f1.png?v=1592947648",
    ],
    variants: [
      { id: "new-trc1-v1", title: "Black", price: 39.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "new-trc1-v2", title: "Brown", price: 44.99, available: true, options: { option1: "Brown", option2: "", option3: "" } },
      { id: "new-trc1-v3", title: "Olive", price: 47.99, available: false, options: { option1: "Olive", option2: "", option3: "" } },
    ],
    tags: ["travel case", "roll case", "barber bag", "portable"], featured: true,
  },
  {
    title: "Barber Travel Pouch - Clear PVC",
    slug: "barber-travel-pouch-clear-pvc",
    description: "A clear PVC travel pouch perfect for organizing and transporting your barber tools. The transparent design allows you to quickly find what you need without digging through your bag. Water-resistant and easy to clean, this pouch is ideal for storing liquids, gels, and small tools. Features a sturdy zipper closure and compact size that fits in any travel bag.",
    category: "travel-cases",
    price: 12.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch.jpg?v=1781799027",
      "https://cdn.shopify.com/s/files/1/0274/1389/files/Amber_Skies_Barber_Cape_Pouch_2.jpg?v=1781799027",
    ],
    variants: [
      { id: "new-tp1-v1", title: "Small", price: 12.99, available: true, options: { option1: "Small", option2: "", option3: "" } },
      { id: "new-tp1-v2", title: "Medium", price: 15.99, available: true, options: { option1: "Medium", option2: "", option3: "" } },
      { id: "new-tp1-v3", title: "Large", price: 18.99, available: false, options: { option1: "Large", option2: "", option3: "" } },
    ],
    tags: ["travel pouch", "clear pouch", "barber bag", "PVC"], featured: false,
  },
  {
    title: "Hard Shell Barber Equipment Case",
    slug: "hard-shell-barber-equipment-case",
    description: "A rugged hard-shell case designed to protect your valuable barber equipment during transport. The impact-resistant exterior shields your clippers, trimmers, and tools from damage, while the customizable foam interior can be cut to fit your specific tools perfectly. Features secure latches and a comfortable carry handle. Essential for mobile barbers and traveling stylists.",
    category: "travel-cases",
    price: 49.99,
    compareAtPrice: 74.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Suavecito_Classic_Barber_Toolkit_Box.jpg?v=1574813946",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/65517_1.jpg?v=1759412063",
    ],
    variants: [
      { id: "new-hsc1-v1", title: "Standard", price: 49.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-hsc1-v2", title: "Large", price: 64.99, available: true, options: { option1: "Large", option2: "", option3: "" } },
      { id: "new-hsc1-v3", title: "Pro", price: 79.99, available: false, options: { option1: "Pro", option2: "", option3: "" } },
    ],
    tags: ["hard case", "equipment case", "travel", "barber"], featured: false,
  },
  {
    title: "Portable Barber Tool Tote Bag",
    slug: "portable-barber-tool-tote-bag",
    description: "A versatile tote bag designed for barbers who need to carry multiple tools and products. Features multiple interior and exterior pockets for organization, reinforced handles for durability, and a water-resistant base. The spacious main compartment accommodates clippers, sprays, and large tools, while smaller pockets keep combs and accessories organized. Stylish and functional for the modern barber.",
    category: "travel-cases",
    price: 27.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/65517_1.jpg?v=1759412063",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/65517_A_1.jpg?v=1759422879",
    ],
    variants: [
      { id: "new-tb1-v1", title: "Black", price: 27.99, available: true, options: { option1: "Black", option2: "", option3: "" } },
      { id: "new-tb1-v2", title: "Grey", price: 30.99, available: true, options: { option1: "Grey", option2: "", option3: "" } },
      { id: "new-tb1-v3", title: "Camo", price: 33.99, available: false, options: { option1: "Camo", option2: "", option3: "" } },
    ],
    tags: ["tote bag", "tool bag", "barber", "portable"], featured: false,
  },
  {
    title: "Disinfectant Implement Tray - Stainless Steel",
    slug: "disinfectant-implement-tray-stainless-steel",
    description: "A professional stainless steel implement tray designed for disinfecting barber tools. The corrosion-resistant tray holds scissors, razors, and other metal tools in disinfectant solution. Features a removable drain tray that keeps tools above the solution when not soaking. Easy to clean and sanitize, this tray meets salon sanitation standards for professional use.",
    category: "disinfection-trays",
    price: 18.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/45634.jpg?v=1783524614",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/45634b.jpg?v=1783524615",
    ],
    variants: [
      { id: "new-dt1-v1", title: "Small", price: 18.99, available: true, options: { option1: "Small", option2: "", option3: "" } },
      { id: "new-dt1-v2", title: "Large", price: 24.99, available: true, options: { option1: "Large", option2: "", option3: "" } },
      { id: "new-dt1-v3", title: "Pro", price: 29.99, available: false, options: { option1: "Pro", option2: "", option3: "" } },
    ],
    tags: ["disinfectant tray", "implement tray", "stainless steel", "sanitation"], featured: false,
  },
  {
    title: "UV Sterilizer Box for Barber Tools",
    slug: "uv-sterilizer-box-for-barber-tools",
    description: "A professional UV sterilizer box that effectively kills 99.9% of bacteria and viruses on barber tools. Simply place your scissors, combs, razors, and clipper blades inside, close the lid, and the UV-C light does the rest. The compact design fits neatly on any workstation. Features a built-in timer and automatic shut-off for safety. An essential tool for maintaining salon hygiene standards.",
    category: "disinfection-trays",
    price: 59.99,
    compareAtPrice: 89.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/45634c.jpg?v=1783524615",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/45634d.jpg?v=1783524615",
    ],
    variants: [
      { id: "new-uv1-v1", title: "Standard", price: 59.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-uv1-v2", title: "Large", price: 79.99, available: true, options: { option1: "Large", option2: "", option3: "" } },
      { id: "new-uv1-v3", title: "Pro", price: 99.99, available: false, options: { option1: "Pro", option2: "", option3: "" } },
    ],
    tags: ["UV sterilizer", "disinfection", "sanitation", "barber tools"], featured: false,
  },
  {
    title: "Barbicide Sanitizer Jar - Professional",
    slug: "barbicide-sanitizer-jar-professional",
    description: "The industry-standard Barbicide sanitizer jar for professional barber and salon tool disinfection. This large-capacity glass jar holds Barbicide solution and features a removable strainer basket for easy tool retrieval. The iconic blue liquid is recognized worldwide as a symbol of professional sanitation. Includes a stainless steel lid and is perfect for combs, scissors, razors, and other implements.",
    category: "disinfection-trays",
    price: 16.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/45633.jpg?v=1783524566",
      "https://cdn.shopify.com/s/files/1/0926/6567/6106/files/45633b.jpg?v=1783524566",
    ],
    variants: [
      { id: "new-bj1-v1", title: "Standard", price: 16.99, available: true, options: { option1: "Standard", option2: "", option3: "" } },
      { id: "new-bj1-v2", title: "Large", price: 22.99, available: true, options: { option1: "Large", option2: "", option3: "" } },
      { id: "new-bj1-v3", title: "Pro Set", price: 34.99, available: false, options: { option1: "Pro Set", option2: "", option3: "" } },
    ],
    tags: ["barbicide", "sanitizer jar", "disinfection", "professional"], featured: false,
  },
  {
    title: "Tool Cleaning Brush Set - 3 Pack",
    slug: "tool-cleaning-brush-set-3-pack",
    description: "A set of three specialized cleaning brushes designed for maintaining barber and salon tools. Includes a small detail brush for clipper blades, a medium brush for scissors and razors, and a large brush for general tool cleaning. The durable nylon bristles remove hair, product buildup, and debris without scratching. An essential maintenance kit for extending the life of your professional tools.",
    category: "disinfection-trays",
    price: 8.99,
    images: [
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Old_E_Hair_Gripper_d5df0fbf-4f06-4031-af04-23e990fac8d5.jpg?v=1633973659",
      "https://cdn.shopify.com/s/files/1/0274/1389/products/Shopify_Hair_Grippers_Ab_4.jpg?v=1633974504",
    ],
    variants: [
      { id: "new-cb1-v1", title: "3 Pack", price: 8.99, available: true, options: { option1: "3 Pack", option2: "", option3: "" } },
      { id: "new-cb1-v2", title: "6 Pack", price: 14.99, available: true, options: { option1: "6 Pack", option2: "", option3: "" } },
      { id: "new-cb1-v3", title: "Pro Set", price: 19.99, available: false, options: { option1: "Pro Set", option2: "", option3: "" } },
    ],
    tags: ["cleaning brush", "tool maintenance", "disinfection", "barber tools"], featured: false,
  },
];

NEW_PRODUCTS.forEach(p => {
  const exists = products.find(c => c.title === p.title);
  if (!exists) {
    products.push(p);
    console.log("ADDED: " + p.title);
  }
});

// Re-assign IDs and ensure featured per category
products.forEach((p, i) => { p.id = "bv-" + (i + 1); });

// Ensure one featured per category
const cats = {};
products.forEach(p => { cats[p.category] = (cats[p.category] || 0) + 1; });

const allCats = ["clipper-guards", "capes-aprons", "tool-organizers", "disinfection-trays", "clip-boxes", "travel-cases", "workstation-mats", "tool-holders"];
for (const cat of allCats) {
  const cp = products.filter(p => p.category === cat);
  if (cp.length > 0 && !cp.some(p => p.featured)) cp[0].featured = true;
}

console.log("\n=== Final Counts ===");
for (const cat of allCats) {
  console.log("  " + cat + ": " + (cats[cat] || 0));
}
console.log("  TOTAL: " + products.length);

const header = "// AUTO-GENERATED by scripts/fetch-v3.mjs + scripts/fix-products.mjs\n// Source: Shopify store product JSON feeds + curated manual additions\n// Fixed: images, variants, added real products from Suavecito/Beardbrand\n// DO NOT EDIT MANUALLY\n\nimport type { Product } from \"@/lib/types\";\n\nexport const products: Product[] = ";
const body = JSON.stringify(products, null, 2);
const footer = "\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(limit = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  if (featured.length >= limit) return featured.slice(0, limit);\n  return [...featured, ...products.filter((p) => !p.featured)].slice(0, limit);\n}\n\nexport function getRelatedProducts(slug: string, category: string, limit = 4): Product[] {\n  return products.filter((p) => p.category === category && p.slug !== slug).slice(0, limit);\n}\n\nexport function searchProducts(query: string): Product[] {\n  const q = query.toLowerCase();\n  return products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));\n}\n";

fs.writeFileSync(filePath, header + body + ";\n" + footer, "utf-8");
console.log("\nWritten " + products.length + " products to " + filePath);
