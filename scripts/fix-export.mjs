// Post-build step for the static export (out/).
// Next's client prefetches route data as   <route>/__next.<segment>.<name>.txt
// but the export can write them nested as  <route>/__next.<segment>/<name>.txt
// (and  __next.projects/$d$slug/__PAGE__.txt  for dynamic routes).
// Add the flat-named copy next to every nested one so prefetching never 404s.
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");
let copied = 0;

/** All .txt files under `dir`, as paths relative to it (using "/"). */
function txtFiles(dir, rel = "") {
  return fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).flatMap((e) => {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) return txtFiles(dir, r);
    return e.name.endsWith(".txt") ? [r] : [];
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);

    if (entry.name.startsWith("__next.")) {
      for (const rel of txtFiles(full)) {
        const flat = path.join(dir, `${entry.name}.${rel.replaceAll("/", ".")}`);
        if (!fs.existsSync(flat)) {
          fs.copyFileSync(path.join(full, rel), flat);
          copied++;
        }
      }
    } else {
      walk(full);
    }
  }
}

if (fs.existsSync(out)) walk(out);
console.log(`fix-export: added ${copied} flat prefetch file(s)`);
