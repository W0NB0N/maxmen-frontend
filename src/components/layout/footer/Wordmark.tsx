"use client";
// The footer wordmark: the full lockup set edge to edge, decorative (the footer has its own logo link).
//
// "Light through fog". At rest the letters sit in mist (a dim, cool fill). A pool of golden-hour light
// (Lume at the mark warming to dawn at the n) clears the fog where the cursor is, and the glyphs nearest
// to it rise a few pixels in a soft wave. Behind the letters a warm haze follows the same light.
// - Fine pointer: the light follows the cursor anywhere in the footer, brighter over the wordmark.
// - Touch, or before the pointer arrives: the light drifts slowly across the word like a sunrise.
// - Reduced motion: no motion at all; the whole word is lit.
// One clock: a gsap.ticker callback that runs only while the wordmark is on screen.
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { GLYPHS, VB, VIEWBOX } from "./lockup";
import styles from "./Wordmark.module.css";

const ID = "ft-wm";

export function Wordmark() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const svg = el.querySelector("svg")!;
    const lit = el.querySelector<SVGGElement>("[data-lit]")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lit.removeAttribute("mask");
      el.dataset.static = "";
      return;
    }
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const footer = el.closest("footer") ?? el;
    const pool = el.querySelector<SVGCircleElement>("[data-pool]")!;
    const haze = el.querySelector<HTMLElement>("[data-haze]")!;
    const pairs = GLYPHS.map((_, i) => Array.from(el.querySelectorAll<SVGPathElement>(`[data-g="${i}"]`)));
    const [vx, vy, vw, vh] = VB;

    let visible = false, pointer = false, over = false, start = -1;
    let scale = vw / Math.max(1, svg.clientWidth); // user units per css px
    const aim = { x: vx + vw * 0.08, y: vy + vh * 0.5, k: 0 };
    const cur = { ...aim };
    const lifts = GLYPHS.map(() => 0);

    const ro = new ResizeObserver(() => { scale = vw / Math.max(1, svg.clientWidth); });
    ro.observe(svg);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "10% 0px" });
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = svg.getBoundingClientRect();
      const s = vw / r.width;
      aim.x = vx + (e.clientX - r.left) * s;
      aim.y = vy + (e.clientY - r.top) * s;
      over = e.clientY > r.top - r.height * 0.35 && e.clientY < r.bottom + r.height * 0.35;
      pointer = true;
    };
    const onLeave = () => { pointer = false; over = false; start = -1; };
    if (fine) {
      footer.addEventListener("pointermove", onMove as EventListener, { passive: true });
      footer.addEventListener("pointerleave", onLeave);
    }

    const tick = (time: number) => {
      if (!visible) return;
      if (!pointer) {
        // Ambient: a slow sunrise sweep from the mark to the n and back, light rising and settling.
        if (start < 0) start = time - (cur.k > 0.05 ? 3.2 : 0);
        const s = time - start;
        aim.x = vx + vw * (0.5 - 0.44 * Math.cos(s * 0.28));
        aim.y = vy + vh * (0.5 + 0.18 * Math.sin(s * 0.41));
        aim.k = fine ? 0.5 : 0.8;
      } else aim.k = over ? 1 : 0.45;

      const dr = gsap.ticker.deltaRatio();
      const kp = 1 - Math.pow(pointer ? 0.88 : 0.95, dr);
      const kk = 1 - Math.pow(0.94, dr);
      cur.x += (aim.x - cur.x) * kp;
      cur.y += (aim.y - cur.y) * kp;
      cur.k += (aim.k - cur.k) * kk;

      pool.setAttribute("cx", cur.x.toFixed(1));
      pool.setAttribute("cy", cur.y.toFixed(1));
      pool.setAttribute("r", (vh * (0.95 + 0.75 * cur.k)).toFixed(1));
      pool.style.opacity = Math.min(1, cur.k * 1.1).toFixed(3);

      const amp = vh * 0.05 * cur.k; // ~7 user units at full light
      const kl = 1 - Math.pow(0.86, dr);
      GLYPHS.forEach((g, i) => {
        const d = (g.cx - cur.x) / (vw * 0.12);
        const target = amp * Math.exp(-d * d);
        const next = lifts[i] + (target - lifts[i]) * kl;
        if (Math.abs(next - lifts[i]) < 0.005) return;
        lifts[i] = next;
        const t = `translate(0px, ${(-next).toFixed(2)}px)`;
        pairs[i].forEach((p) => { p.style.transform = t; });
      });

      haze.style.transform = `translate3d(${((cur.x - vx) / scale).toFixed(1)}px, ${((cur.y - vy) / scale).toFixed(1)}px, 0) translate(-50%, -50%)`;
      haze.style.opacity = (cur.k * 0.9).toFixed(3);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect(); ro.disconnect();
      footer.removeEventListener("pointermove", onMove as EventListener);
      footer.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const [vx, vy, vw, vh] = VB;
  return (
    <div ref={root} className={styles.wordmark} aria-hidden="true">
      <span className={styles.haze} data-haze />
      <svg viewBox={VIEWBOX} className={styles.svg} focusable="false" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`${ID}-fog`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F5F7F5" stopOpacity="0.16" />
            <stop offset="1" stopColor="#8EE6CF" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id={`${ID}-sun`} gradientUnits="userSpaceOnUse" x1={vx} y1="0" x2={vx + vw} y2="0">
            <stop offset="0" stopColor="#8EE6CF" />
            <stop offset="0.3" stopColor="#DDF5EC" />
            <stop offset="0.55" stopColor="#FBF3E8" />
            <stop offset="0.8" stopColor="#F6E5D1" />
            <stop offset="1" stopColor="#F2C9A0" />
          </linearGradient>
          <radialGradient id={`${ID}-pool`}>
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="0.7" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={`${ID}-mask`} maskUnits="userSpaceOnUse" x={vx - vw} y={vy - vh * 3} width={vw * 3} height={vh * 7}>
            <circle data-pool cx={vx + vw * 0.08} cy={vy + vh / 2} r={vh} fill={`url(#${ID}-pool)`} style={{ opacity: 0 }} />
          </mask>
        </defs>
        <g className={styles.base} fill={`url(#${ID}-fog)`}>
          {GLYPHS.map((g, i) => <path key={i} d={g.d} data-g={i} />)}
        </g>
        <g className={styles.lit} fill={`url(#${ID}-sun)`} mask={`url(#${ID}-mask)`} data-lit>
          {GLYPHS.map((g, i) => <path key={i} d={g.d} data-g={i} />)}
        </g>
      </svg>
    </div>
  );
}
