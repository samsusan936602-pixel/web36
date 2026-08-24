import fs from "fs";
const c = fs.readFileSync("src/lib/data/products.ts","utf8");
const matches = c.match(/"category":\s*"([^"]+)"/g);
if(matches){
  const counts = {};
  matches.forEach(m => {
    const cat = m.match(/"([^"]+)"$/)[1];
    counts[cat] = (counts[cat]||0)+1;
  });
  console.log(JSON.stringify(counts, null, 2));
  console.log("TOTAL:", matches.length);
} else {
  console.log("NO PRODUCTS");
}
