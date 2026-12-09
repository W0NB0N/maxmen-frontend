// Generates src/styles/tokens.css from tokens/tokens.json (the design system export).
// Run: node scripts/build-tokens.mjs   (also runs automatically before `next build`).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(resolve(root, "tokens/tokens.json"), "utf8"));

const light = [];
const night = [];
const push = (name, value) => {
  if (value && typeof value === "object") {
    if ("bone" in value) light.push(`  --${name}: ${value.bone};`);
    if ("night" in value) night.push(`  --${name}: ${value.night};`);
  } else if (value !== undefined) {
    light.push(`  --${name}: ${value};`);
  }
};

for (const [group, def] of Object.entries(t)) {
  if (!def || typeof def !== "object" || Array.isArray(def)) continue;
  if (Array.isArray(def.tokens)) for (const tok of def.tokens) push(tok.name, tok.value);
  if (group === "type") {
    if (def.families) for (const [k, v] of Object.entries(def.families)) push(`font-${k}-stack`, v);
    for (const g of def.groups ?? [])
      for (const s of g.styles ?? []) {
        push(`${s.name}-size`, s.fontSize);
        const lh = typeof s.lineHeight === "number" ? s.lineHeight : s.lineHeight;
        push(`${s.name}-lh`, lh);
        if (s.letterSpacing) push(`${s.name}-ls`, s.letterSpacing);
      }
  }
}

const css = `/* AUTO-GENERATED from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */
:root {
${light.join("\n")}
}

[data-theme="night"] {
${night.join("\n")}
}
`;
const out = resolve(root, "src/styles/tokens.css");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, css);
console.log(`tokens.css: ${light.length} light, ${night.length} night vars`);
