// Builds a static preview copy of the site into preview/ for sharing as a claude.ai page.
// Not used in production. The host reserves paths starting with "_" and serves the page from a
// sub-path, so this renames _next → nx and makes every asset link relative.
// Run: npm run preview:build
import { execSync } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, renameSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "out");
const dest = join(root, "preview");

execSync("node scripts/build-tokens.mjs && next build", { cwd: root, stdio: "inherit", env: { ...process.env, PREVIEW_EXPORT: "1" } });
rmSync(dest, { recursive: true, force: true });
cpSync(out, dest, { recursive: true });
renameSync(join(dest, "_next"), join(dest, "nx"));

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const file of walk(dest)) {
  const rel = relative(dest, file);
  // Drop files the host refuses (any "_" segment) and pages the preview doesn't need.
  if (rel.split("/").some((s) => s.startsWith("_")) || rel.startsWith("404")) { rmSync(file); continue; }
  if (!/\.(html|js|txt|css)$/.test(file)) continue;
  let s = readFileSync(file, "utf8");
  const before = s;
  if (file.endsWith(".css")) s = s.replaceAll("url(/_next/static/media/", "url(../media/");
  else s = s.replace(/(?<![\w./:])\/(?:_next)\//g, "nx/").replace(/(?<![\w./:])\/(photos|brand)\//g, "$1/").replace(/(?<![\w./:])\/icon\.svg/g, "icon.svg");
  if (s !== before) writeFileSync(file, s);
}
const index = join(dest, "index.html");
if (existsSync(index)) {
  const meta = '<meta name="claude:search" content="Preview of the maxmen homepage, a private doctor-led men&#x27;s health clinic in India: golden-hour photography, serif headlines and a Book my ₹69 call booking sheet. Calm, clinical, editorial landing page."/>';
  writeFileSync(index, readFileSync(index, "utf8").replace("</title>", `</title>${meta}`));
}
console.log(`preview ready: ${dest}`);
