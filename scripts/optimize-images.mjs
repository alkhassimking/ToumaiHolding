// Generates optimized WebP versions of the PNG logos (originals are kept).
// Run: node scripts/optimize-images.mjs
import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("public/logos");
const files = (await readdir(dir)).filter((f) => f.endsWith(".png"));
for (const f of files) {
  const out = f === "Toumai Holding.png" ? "toumai-logo.webp" : f.replace(/\.png$/, ".webp");
  const size = f === "Toumai Holding.png" ? 512 : 256;
  await sharp(path.join(dir, f))
    .resize(size, size, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(path.join(dir, out));
  console.log(`${f} -> ${out}`);
}
