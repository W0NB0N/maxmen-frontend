// Geometry for "It's rarely just one thing." Every curve is generated from a few anchor points so
// the knot, the braid and the strands share one hand. Paths use pathLength="1" so a single dash
// value draws any of them.

type Pt = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const f = (n: number) => Math.round(n * 10) / 10;

/** Point on an ellipse centred at c, radii rx/ry, rotated rot degrees, at parameter t degrees. */
function onEllipse(c: Pt, rx: number, ry: number, rot: number, t: number): Pt {
  const r = rad(rot), a = rad(t);
  return [
    c[0] + rx * Math.cos(a) * Math.cos(r) - ry * Math.sin(a) * Math.sin(r),
    c[1] + rx * Math.cos(a) * Math.sin(r) + ry * Math.sin(a) * Math.cos(r),
  ];
}

// Four loops of slightly different shape and tilt: overlaid, they read as one knot.
const LOOPS = [
  { rx: 46, ry: 25, rot: 18, dx: -4, dy: -3, t0: 180 },
  { rx: 40, ry: 30, rot: -36, dx: 4, dy: 2, t0: 200 },
  { rx: 52, ry: 21, rot: 68, dx: 0, dy: 4, t0: 160 },
  { rx: 33, ry: 33, rot: 0, dx: 2, dy: -2, t0: 190 },
];

/** The last part of each tangle line: an arc most of the way round its loop. */
function loop(i: number, k: Pt, turn = 0, k2 = 1.5) {
  const L = LOOPS[i];
  const rx = L.rx * k2, ry = L.ry * k2;
  const c: Pt = [k[0] + L.dx * k2, k[1] + L.dy * k2];
  const p0 = onEllipse(c, rx, ry, L.rot + turn, L.t0);
  const p1 = onEllipse(c, rx, ry, L.rot + turn, L.t0 + 300);
  return { p0, arc: `A${f(rx)} ${f(ry)} ${L.rot + turn} 1 1 ${f(p1[0])} ${f(p1[1])}` };
}

// ---- Desktop: one wide stage (viewBox 780 × 560) -------------------------------------------------
export const H = {
  vb: "0 0 780 560",
  knot: [380, 270] as Pt,
  words: [120, 214, 318, 430].map((y) => ({ x: 196, y })),
  experts: [140, 280, 420].map((y) => ({ x: 566, y })),
};
export const hTangle = H.words.map((w, i) => {
  const s: Pt = [212, w.y - 6];
  const { p0, arc } = loop(i, H.knot);
  return `M${s[0]} ${s[1]} C${s[0] + 84} ${s[1]} ${f(p0[0] - 76)} ${f(p0[1])} ${f(p0[0])} ${f(p0[1])} ${arc}`;
});
export const hStrands = H.experts.map((e) => {
  const [kx, ky] = H.knot;
  return `M${kx} ${ky} C${kx + 96} ${ky} ${e.x - 100} ${e.y} ${e.x} ${e.y}`;
});

// ---- Phone / static frames: vertical braid (viewBox 360 × H) ------------------------------------
export const V = {
  tangleVb: "0 0 360 600",
  wordsY: [34, 70, 106, 142],
  knot: [180, 480] as Pt,
  splitVb: "0 0 360 440",
  splitKnot: [180, 40] as Pt,
  experts: [150, 270, 390].map((y, i) => ({ x: 30 + i * 18, y })),
};
// The four lines leave their words, braid as they fall (columns swap order), then knot.
const COL_A = [112, 156, 204, 248];
const COL_B = [248, 204, 156, 112];
export const vTangle = V.wordsY.map((y, i) => {
  const s: Pt = [282, y - 5];
  const { p0, arc } = loop(i, V.knot, 90, 1.25);
  const a = COL_A[i], b = COL_B[i];
  return [
    `M${s[0]} ${s[1]}`,
    `C${326 - i * 12} ${s[1]} ${326 - i * 12} ${200} ${a} ${250}`,
    `S${b} ${320} ${b} ${350}`,
    `S${f(p0[0])} ${f(p0[1] - 60)} ${f(p0[0])} ${f(p0[1])}`,
    arc,
  ].join(" ");
});
export const vSplitKnot = [0, 1, 2, 3].map((i) => {
  const { p0, arc } = loop(i, V.splitKnot, 0, 0.9);
  return `M${f(p0[0])} ${f(p0[1])} ${arc}`;
});
export const vStrands = V.experts.map((e) => {
  const [kx, ky] = V.splitKnot;
  // Each strand peels off the knot, settles into its own lane on the left, then runs down to its expert.
  return `M${kx} ${ky + 20} C${kx - 40} ${ky + 70} ${e.x} ${ky + 40} ${e.x} ${ky + 110} L${e.x} ${e.y}`;
});
export const hKnotOnly = [0, 1, 2, 3].map((i) => {
  const { p0, arc } = loop(i, H.knot);
  return `M${f(p0[0])} ${f(p0[1])} ${arc}`;
});
