// Builds the "fog" layer for every photograph: a tiny, heavily blurred copy (about 3 KB) that the
// FogImage component stretches over the sharp photo and masks, so edges dissolve into mist without
// any live CSS blur. Run: node scripts/build-fog.mjs (outputs public/photos/fog/<dir>-<name>.webp).
import { readdirSync, mkdirSync, statSync } from "node:fs";
import { join, relative, resolve, dirname, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public/photos");
const out = join(src, "fog");
mkdirSync(out, { recursive: true });

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  if (p === out) return [];
  return statSync(p).isDirectory() ? walk(p) : /\.(jpe?g|webp|png)$/i.test(f) ? [p] : [];
});

for (const file of walk(src)) {
  const rel = relative(src, file).split("\\").join("/");
  const name = rel.replace(/\.[^.]+$/, "").replace(/\//g, "-");
  await sharp(file).resize({ width: 240 }).blur(7).modulate({ saturation: 1.08 }).webp({ quality: 62 })
    .toFile(join(out, `${name}.webp`));
  console.log("fog", rel, "->", `fog/${name}.webp`);
}
