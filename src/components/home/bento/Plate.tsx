"use client";
// The nutritionist's plate: a steel thali from above, split into five portions. One value t moves
// every wedge from the usual plate (0) to the plan (1); labels and percentages follow it. It plays
// once as it comes into view, the switch tweens either way, and tapping a portion explains it.
// Reduced motion: the plan, still; the switch changes instantly. An illustration, not a prescription.
import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import s from "./Plate.module.css";

type Part = { key: string; name: string; usual: number; plan: number; note: string };
type Props = { usual: string; plan: string; hint: string; caption: string; parts: readonly Part[] };

const C = 200, R = 150;
const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const wedge = (a0: number, a1: number) => {
  const [x0, y0] = polar(R, a0), [x1, y1] = polar(R, a1);
  return `M${C} ${C}L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
};

export function Plate({ usual, plan, hint, caption, parts }: Props) {
  const id = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);
  const tw = useRef({ t: 0 });
  const [t, setT] = useState(0);
  const [mode, setMode] = useState<"usual" | "plan">("usual");
  const [sel, setSel] = useState<number | null>(null);
  const reduce = useRef(false);

  const go = (to: number, delay = 0) => {
    setMode(to ? "plan" : "usual");
    if (reduce.current) { gsap.killTweensOf(tw.current); tw.current.t = to; setT(to); return; }
    gsap.to(tw.current, { t: to, duration: 1.4, delay, ease: "power3.inOut", overwrite: true, onUpdate: () => setT(tw.current.t) });
  };

  // First time in view: show the usual plate, then rebalance it.
  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) { go(1); return; }
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(1, 0.65); io.disconnect(); } }, { threshold: 0.55 });
    io.observe(el);
    return () => { io.disconnect(); gsap.killTweensOf(tw.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let at = 0;
  const shapes = parts.map((p) => {
    const share = p.usual + (p.plan - p.usual) * t;
    const a0 = at, a1 = at + share * 3.6;
    at = a1;
    const [lx, ly] = polar(share < 13 ? 122 : 96, (a0 + a1) / 2);
    return { ...p, share, d: wedge(a0, a1), lx: (lx / 400) * 100, ly: (ly / 400) * 100 };
  });

  return (
    <div ref={root} className={s.wrap}>
      <span className={s.seg} role="group" aria-label="Which plate">
        <span className={s.segThumb} data-at={mode} aria-hidden="true" />
        <button type="button" aria-pressed={mode === "usual"} onClick={() => go(0)}>{usual}</button>
        <button type="button" aria-pressed={mode === "plan"} onClick={() => go(1)}>{plan}</button>
      </span>

      <div className={s.stage}>
        <svg viewBox="0 0 400 400" className={s.svg} aria-hidden="true">
          <defs>
            <filter id={`${id}-sh`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
            <pattern id={`${id}-grain`} width="16" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
              <rect width="16" height="14" fill="#F3D3A1" />
              <ellipse cx="4" cy="4" rx="2.6" ry="1.1" fill="#FCEFD6" /><ellipse cx="12" cy="10" rx="2.6" ry="1.1" fill="#FCEFD6" transform="rotate(40 12 10)" />
            </pattern>
            <pattern id={`${id}-dal`} width="13" height="13" patternUnits="userSpaceOnUse">
              <rect width="13" height="13" fill="#E3A456" />
              <circle cx="3" cy="4" r="1.1" fill="rgba(14,42,45,0.38)" /><circle cx="9.5" cy="10" r="0.8" fill="rgba(14,42,45,0.3)" />
            </pattern>
            <pattern id={`${id}-sabzi`} width="18" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
              <rect width="18" height="16" fill="#4F8F74" />
              <path d="M3 5h6M11 12h5" stroke="#8CCBA9" strokeWidth="2" strokeLinecap="round" />
            </pattern>
            <pattern id={`${id}-curd`} width="22" height="12" patternUnits="userSpaceOnUse">
              <rect width="22" height="12" fill="#FBFAF6" />
              <path d="M0 6q5.5-4 11 0t11 0" fill="none" stroke="#E1E7E2" strokeWidth="1.2" />
            </pattern>
            <pattern id={`${id}-salad`} width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#AFDFC6" />
              <circle cx="6" cy="6" r="3.6" fill="#E9F7EF" stroke="#6FB894" strokeWidth="1" /><circle cx="15" cy="15" r="3" fill="#E9F7EF" stroke="#6FB894" strokeWidth="1" />
            </pattern>
          </defs>
          {/* The steel thali */}
          <circle cx="200" cy="210" r="186" fill="rgba(14,42,45,0.2)" filter={`url(#${id}-sh)`} />
          <circle cx="200" cy="200" r="188" fill="#E6EBE9" />
          <circle cx="200" cy="200" r="176" fill="#D5DDDB" />
          <circle cx="200" cy="200" r="168" fill="#F1F4F2" />
          <path d="M66 120A156 156 0 0 1 150 52" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3.5" strokeLinecap="round" />
          {/* The portions; a plate-coloured stroke draws the gaps between them. */}
          <g className={s.wedges}>
            {shapes.map((p, k) => (
              <path key={p.key} d={p.d} fill={`url(#${id}-${p.key})`} stroke="#F1F4F2" strokeWidth="3.5" strokeLinejoin="round"
                data-dim={sel !== null && sel !== k ? "" : undefined} />
            ))}
          </g>
          <circle cx="200" cy="200" r="22" fill="#F1F4F2" />
        </svg>
        {shapes.map((p, k) => (
          <button key={p.key} type="button" className={s.label} style={{ left: `${p.lx}%`, top: `${p.ly}%` }}
            aria-pressed={sel === k} data-dim={sel !== null && sel !== k ? "" : undefined}
            onClick={() => setSel(sel === k ? null : k)}>
            <span>{p.name}</span>
            <small>{Math.round(p.share)}%</small>
          </button>
        ))}
      </div>

      <p className={s.note} aria-live="polite">{sel === null ? hint : parts[sel].note}</p>
      <p className={s.caption}>{caption}</p>
    </div>
  );
}
