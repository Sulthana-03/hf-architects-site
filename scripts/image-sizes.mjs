// Generates src/data/image-sizes.json (intrinsic width/height of every raster image in /public/images)
// so <Img> can render next/image without guessing dimensions.  Run: npm run images
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public");
const out = {};

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) out[`/${path.relative(root, full).replaceAll("\\", "/")}`] = full;
  }
}
walk(path.join(root, "images"));

const sizes = {};
for (const [url, file] of Object.entries(out)) {
  const { width, height } = await sharp(file).metadata();
  sizes[url] = [width, height];
}
fs.writeFileSync(path.join(process.cwd(), "src/data/image-sizes.json"), JSON.stringify(sizes, null, 2));
console.log(`wrote ${Object.keys(sizes).length} image sizes`);
