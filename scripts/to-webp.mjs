// One-off: converts every jpg/png in /public/images to .webp (originals are removed;
// favicon files stay as png for browser compatibility). Run: node scripts/to-webp.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public", "images");
const keep = new Set(["favicon.png", "favicon2.png"]);
let before = 0, after = 0, n = 0;

async function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { await walk(full); continue; }
    if (!/\.(jpe?g|png)$/i.test(e.name) || keep.has(e.name)) continue;
    const out = full.replace(/\.(jpe?g|png)$/i, ".webp");
    const isPng = /\.png$/i.test(e.name);
    await sharp(full).webp({ quality: 82, effort: 5, ...(isPng ? { alphaQuality: 90 } : {}) }).toFile(out);
    before += fs.statSync(full).size; after += fs.statSync(out).size; n++;
    fs.unlinkSync(full);
  }
}
await walk(root);
console.log(`${n} images -> webp  ${(before/1048576).toFixed(1)}MB -> ${(after/1048576).toFixed(1)}MB`);
