import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public", "images");

/** @type {{ file: string; w: number; h: number; label: string; bg: string; fg?: string }[]} */
const IMAGES = [
  // Common
  { file: "logo.png", w: 240, h: 60, label: "NOVORA", bg: "#8A9A82", fg: "#F7F5F0" },
  { file: "icon.png", w: 64, h: 64, label: "N", bg: "#8A9A82", fg: "#F7F5F0" },
  { file: "common/hero_01.jpg", w: 1600, h: 900, label: "HERO 01", bg: "#8A9A82" },
  { file: "common/hero_02.jpg", w: 1600, h: 900, label: "HERO 02", bg: "#6F7F68" },
  { file: "common/hero_03.jpg", w: 1600, h: 900, label: "HERO 03", bg: "#9BA88F" },
  { file: "common/hero_04.jpg", w: 1600, h: 900, label: "HERO 04", bg: "#B8A990" },
  { file: "common/about.jpg", w: 1200, h: 800, label: "ABOUT", bg: "#A8B49E" },
  { file: "common/subscription.jpg", w: 1200, h: 800, label: "SUBSCRIPTION", bg: "#C4B8A5" },
  { file: "common/empty-cart.jpg", w: 800, h: 800, label: "EMPTY CART", bg: "#E8DFD0", fg: "#3B3630" },

  // Skincare
  { file: "products/skincare/01.jpg", w: 1000, h: 1000, label: "SKINCARE 01", bg: "#B7C4B0" },
  { file: "products/skincare/02.jpg", w: 1000, h: 1000, label: "SKINCARE 02", bg: "#A8B49E" },
  { file: "products/skincare/03.jpg", w: 1000, h: 1000, label: "SKINCARE 03", bg: "#9AA88F" },
  { file: "products/skincare/04.jpg", w: 1000, h: 1000, label: "SKINCARE 04", bg: "#8A9A82" },

  // Innercare
  { file: "products/innercare/01.jpg", w: 1000, h: 1000, label: "INNERCARE 01", bg: "#D4CBB8" },
  { file: "products/innercare/02.jpg", w: 1000, h: 1000, label: "INNERCARE 02", bg: "#C4B8A5" },
  { file: "products/innercare/03.jpg", w: 1000, h: 1000, label: "INNERCARE 03", bg: "#B5A894" },
  { file: "products/innercare/04.jpg", w: 1000, h: 1000, label: "INNERCARE 04", bg: "#A69882" },

  // Hair & Body
  { file: "products/hairbody/01.jpg", w: 1000, h: 1000, label: "HAIRBODY 01", bg: "#C9D0C4" },
  { file: "products/hairbody/02.jpg", w: 1000, h: 1000, label: "HAIRBODY 02", bg: "#B5BFAF" },
  { file: "products/hairbody/03.jpg", w: 1000, h: 1000, label: "HAIRBODY 03", bg: "#A1AF9A" },
  { file: "products/hairbody/04.jpg", w: 1000, h: 1000, label: "HAIRBODY 04", bg: "#8D9E85" },

  // Aroma & Fragrance
  { file: "products/aroma/01.jpg", w: 1000, h: 1000, label: "AROMA 01", bg: "#E0D6C8" },
  { file: "products/aroma/02.jpg", w: 1000, h: 1000, label: "AROMA 02", bg: "#D0C4B2" },
  { file: "products/aroma/03.jpg", w: 1000, h: 1000, label: "AROMA 03", bg: "#C0B29C" },
  { file: "products/aroma/04.jpg", w: 1000, h: 1000, label: "AROMA 04", bg: "#B0A086" },
];

function svg({ w, h, label, bg, fg = "#F7F5F0" }) {
  const fontSize = Math.max(18, Math.round(Math.min(w, h) * 0.06));
  return Buffer.from(`
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${bg}"/>
      <rect x="8%" y="8%" width="84%" height="84%" fill="none" stroke="${fg}" stroke-opacity="0.25" stroke-width="2"/>
      <text
        x="50%" y="48%"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="${fontSize}"
        fill="${fg}"
      >${label}</text>
      <text
        x="50%" y="58%"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial, sans-serif"
        font-size="${Math.round(fontSize * 0.55)}"
        fill="${fg}"
        fill-opacity="0.7"
      >${w}×${h}</text>
    </svg>
  `);
}

async function generateOne(item) {
  const outPath = path.join(OUT, item.file);
  await mkdir(path.dirname(outPath), { recursive: true });

  const pipeline = sharp(svg(item)).resize(item.w, item.h);
  if (item.file.endsWith(".png")) {
    await pipeline.png().toFile(outPath);
  } else {
    await pipeline.jpeg({ quality: 82 }).toFile(outPath);
  }
  console.log(`✓ ${item.file}`);
}

async function main() {
  console.log(`Generating ${IMAGES.length} placeholders → public/images/`);
  for (const item of IMAGES) {
    await generateOne(item);
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
