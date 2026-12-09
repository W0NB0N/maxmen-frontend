// The supplied lockup, split into its seven glyphs (mark, m, a, x, m, e, n) so the footer wordmark can
// move each one on its own. The path data is the brand's, unchanged: each glyph is a run of the
// original subpaths (a letter and its counters stay together), so drawn together they are the lockup.
import { LOCKUP_VIEWBOX, MARK_PATH, WORDMARK_PATH } from "@/components/brand/paths";

export type LockupGlyph = { d: string; x0: number; x1: number; cx: number };

const ARGS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, Z: 0 };

/** Split an absolute path into subpaths with their horizontal extent (control points included). */
function subpaths(d: string) {
  const parts = d.split(/(?=M)/).map((s) => s.trim()).filter(Boolean);
  return parts.map((p) => {
    const tokens = p.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
    let x0 = Infinity, x1 = -Infinity, cmd = "M", i = 0;
    while (i < tokens.length) {
      const t = tokens[i];
      if (/[A-Za-z]/.test(t)) { cmd = t.toUpperCase(); i++; if (cmd === "Z") continue; }
      const n = ARGS[cmd] ?? 2;
      const nums = tokens.slice(i, i + n).map(Number);
      i += n;
      if (cmd === "V") continue;
      const xs = cmd === "H" ? nums : nums.filter((_, k) => k % 2 === 0);
      xs.forEach((x) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); });
    }
    return { d: p, x0, x1 };
  });
}

function glyphs(d: string): LockupGlyph[] {
  const out: LockupGlyph[] = [];
  for (const s of subpaths(d).sort((a, b) => a.x0 - b.x0)) {
    const last = out[out.length - 1];
    if (last && s.x0 >= last.x0 && s.x1 <= last.x1) last.d += s.d; // a counter inside its letter
    else out.push({ ...s, cx: 0 });
  }
  return out.map((g) => ({ ...g, cx: (g.x0 + g.x1) / 2 }));
}

export const VIEWBOX = LOCKUP_VIEWBOX;
export const VB = LOCKUP_VIEWBOX.split(" ").map(Number) as [number, number, number, number];
export const MARK: LockupGlyph = { d: MARK_PATH, x0: 0, x1: 172, cx: 86 };
export const LETTERS = glyphs(WORDMARK_PATH);
export const GLYPHS: LockupGlyph[] = [MARK, ...LETTERS];
