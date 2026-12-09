"use client";
// Section · How it works, as a lifeline. One calm line runs through the real journey.
//
// Desktop (≥ 1024 px, fine pointer, motion): the section pins and the track moves left with the
// scroll. The line is one SVG path built from the measured station nodes (a soft wave that crosses
// the baseline at every node): a dotted path shows the way ahead, the solid stroke draws with
// progress (stroke-dashoffset), and a small light rides its tip. The tip holds still near the middle
// of the screen while the stations pass under it; a station clears into focus (data-on, CSS) the
// moment the line reaches it. Tabbing into a station scrolls the page to the point where it is lit.
// Snap: when a scroll stops inside the pin, the track glides on to the next station in the direction
// of travel (or back to the previous one), so it never rests between two steps.
// Phones and tablets: a vertical lifeline down the left; each segment draws with the scroll and its
// station clears when the line reaches it. Reduced motion / no JS: a plain ordered list, every
// station visible and the line fully drawn (4 across on desktop).
// One clock: ScrollTrigger + GSAP ticker only. Hidden states are gated on html.motion in CSS.
import { useRef, useState } from "react";
import { lifeline } from "@/content/lifeline";
import { site } from "@/content/site";
import { Field } from "@/components/atmosphere/Field";
import { BookButton } from "@/components/booking/BookButton";
import { CtaRow } from "@/components/ui/PriceTag";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { ArchEdge } from "@/components/atmosphere/ArchEdge";
import { Scene } from "./lifeline/Scene";
import styles from "./Lifeline.module.css";

const TRACK_MQ = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const pad = (n: number) => String(n).padStart(2, "0");
// Slope of the line as it crosses each node: alternating sides, slightly uneven, like a breath.
const SLOPES = [0.13, -0.17, 0.12, -0.19, 0.14, -0.16, 0.12, -0.15];

/** Offset of el inside ancestor, ignoring transforms. */
function offsetIn(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0, y = 0, n: HTMLElement | null = el;
  while (n && n !== ancestor) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
  return { x, y };
}

export function Lifeline() {
  const root = useRef<HTMLElement>(null);
  const [tabbable, setTabbable] = useState(false);
  const { stations } = lifeline;

  useGSAP(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const mm = gsap.matchMedia();
    mm.add({ track: TRACK_MQ, motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { track, motion } = ctx.conditions as { track: boolean; motion: boolean };
      if (!motion) return;
      return track ? setupTrack(el, setTabbable) : setupVertical(el);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="how-it-works" data-curtain className={styles.root} aria-labelledby="lifeline-title">
      <ArchEdge to="light" from="#0A2428" />
      <Field tone="bone" />
      <span className={styles.fadeTop} aria-hidden="true" />
      <span className={styles.fadeBottom} aria-hidden="true" />
      <div className={styles.stage}>
        <div className={styles.track} data-track>
          <header className={styles.intro}>
            <h2 id="lifeline-title" className={`heading ${styles.title}`} data-reveal>
              {lifeline.title.before} <em>{lifeline.title.em}</em> {lifeline.title.after}
            </h2>
            <p className={styles.lead} data-reveal style={{ "--i": 2 } as React.CSSProperties}>{lifeline.lead}</p>
          </header>

          <svg className={styles.line} aria-hidden="true" focusable="false" data-line>
            <defs>
              <linearGradient id="ll-ink" gradientUnits="userSpaceOnUse" x1="0" x2="1000" y1="0" y2="0" data-grad>
                <stop offset="0" stopColor="#0B6E68" stopOpacity="0" />
                <stop offset="0.04" stopColor="#0B6E68" />
                <stop offset="0.8" stopColor="#0B6E68" />
                <stop offset="1" stopColor="#C98A4B" />
              </linearGradient>
              <radialGradient id="ll-head">
                <stop offset="0" stopColor="#8EE6CF" stopOpacity="0.9" />
                <stop offset="0.45" stopColor="#8EE6CF" stopOpacity="0.35" />
                <stop offset="1" stopColor="#8EE6CF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path className={styles.dots} data-path="dots" />
            <path className={styles.glow} data-path="glow" />
            <path className={styles.ink} data-path="ink" stroke="url(#ll-ink)" />
            <g data-head className={styles.head}>
              <circle r="18" fill="url(#ll-head)" className={styles.halo} />
              <circle r="4" className={styles.core} />
            </g>
          </svg>

          <ol className={styles.stations} role="list">
            {stations.map((s, i) => (
              <li
                key={s.id}
                className={styles.station}
                data-station={i}
                data-kind={s.id}
                tabIndex={tabbable ? 0 : undefined}
                aria-labelledby={`ll-${s.id}`}
              >
                <div className={styles.visual}><Scene kind={s.id} /></div>
                <span className={styles.seg} aria-hidden="true"><i data-fill /></span>
                <span className={styles.node} data-node aria-hidden="true" />
                <div className={styles.copy}>
                  <span className={styles.num} aria-hidden="true">{pad(i + 1)}</span>
                  <h3 id={`ll-${s.id}`} className={styles.stTitle}><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                  <p className={styles.stText}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.end} data-lifeline-end>
            <span className={styles.sun} aria-hidden="true" />
            <span className={styles.endNode} data-node aria-hidden="true" />
            <div className={styles.endCopy}>
              <h3 className={styles.endTitle}>{lifeline.end.title}</h3>
              <p className={styles.endText}>{lifeline.end.text}</p>
              <CtaRow className={styles.cta}><BookButton magnetic>{site.cta.label}</BookButton></CtaRow>
            </div>
          </div>
        </div>

        <div className={styles.progress} aria-hidden="true">
          <div className={styles.progressIn}>
            <span className={styles.count}><b data-count>01</b><span>/ {pad(stations.length)}</span></span>
            <span className={styles.labels}>
              {stations.map((s, i) => <span key={s.id} data-label={i}>{s.short}</span>)}
            </span>
            <span className={styles.mini}>
              <i className={styles.miniFill} data-minifill />
              {stations.map((s, i) => <b key={s.id} data-tick={i} style={{ left: `${(i / (stations.length - 1)) * 100}%` }} />)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------------------------- */
/* Desktop: pinned horizontal track                                                               */
/* --------------------------------------------------------------------------------------------- */
function setupTrack(el: HTMLElement, setTabbable: (v: boolean) => void) {
  const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
  const track = el.querySelector<HTMLElement>("[data-track]")!;
  const svg = el.querySelector<SVGSVGElement>("[data-line]")!;
  const grad = svg.querySelector<SVGLinearGradientElement>("[data-grad]")!;
  const dots = svg.querySelector<SVGPathElement>('[data-path="dots"]')!;
  const glow = svg.querySelector<SVGPathElement>('[data-path="glow"]')!;
  const ink = svg.querySelector<SVGPathElement>('[data-path="ink"]')!;
  const head = svg.querySelector<SVGGElement>("[data-head]")!;
  const intro = el.querySelector<HTMLElement>("header")!;
  const stations = q("[data-station]");
  const end = el.querySelector<HTMLElement>("[data-lifeline-end]")!;
  const nodes = q("[data-station] [data-node]");
  const endNode = end.querySelector<HTMLElement>("[data-node]")!;
  const countEl = el.querySelector<HTMLElement>("[data-count]")!;
  const labels = q("[data-label]");
  const ticks = q("[data-tick]");
  const miniFill = el.querySelector<HTMLElement>("[data-minifill]")!;

  const H = 160; // svg band height; the baseline runs through its middle
  const geo = { start: 0, endX: 0, nodeX: [] as number[], anchor: 0, dist: 0, total: 0, lead: 0, xs: [] as number[], ls: [] as number[] };
  // Progress is read live from the tweens on every render: a refresh restores their progress
  // without firing onUpdate, so cached values would go stale.
  let pre: gsap.core.Tween | null = null;
  let move: gsap.core.Tween | null = null;
  let active = -2, endOn = false;

  const measure = () => {
    const vw = el.clientWidth;
    geo.dist = Math.max(0, track.scrollWidth - vw);
    const n0 = offsetIn(nodes[0], track);
    const y = n0.y + nodes[0].offsetHeight / 2;
    geo.nodeX = nodes.map((n) => offsetIn(n, track).x + n.offsetWidth / 2);
    geo.start = offsetIn(intro, track).x;
    geo.endX = offsetIn(endNode, track).x + endNode.offsetWidth / 2;
    geo.anchor = geo.endX - geo.dist; // the tip's screen x: the line completes exactly as the pin ends
    geo.lead = vw * 0.1;

    // Points: start, every node, end. Each crossing has a slope; control arms are 40% of each gap,
    // on the same tangent both sides, so the wave stays smooth (G1) and x stays monotonic.
    const pts = [geo.start, ...geo.nodeX, geo.endX];
    const slope = [0, ...SLOPES.slice(0, geo.nodeX.length), 0];
    const m = H / 2;
    let d = `M${pts[0]},${m}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = (pts[i + 1] - pts[i]) * 0.4;
      d += ` C${pts[i] + a},${m + slope[i] * a} ${pts[i + 1] - a},${m - slope[i + 1] * a} ${pts[i + 1]},${m}`;
    }
    const w = track.scrollWidth;
    svg.setAttribute("viewBox", `0 0 ${w} ${H}`);
    svg.style.width = `${w}px`;
    svg.style.height = `${H}px`;
    svg.style.top = `${y - m}px`;
    [dots, glow, ink].forEach((p) => p.setAttribute("d", d));
    grad.setAttribute("x1", String(geo.start));
    grad.setAttribute("x2", String(geo.endX));
    geo.total = ink.getTotalLength();
    [glow, ink].forEach((p) => { p.style.strokeDasharray = `${geo.total} ${geo.total}`; });

    // x → length lookup (the path is monotonic in x)
    const N = Math.max(64, Math.ceil(geo.total / 6));
    geo.xs = []; geo.ls = [];
    for (let i = 0; i <= N; i++) {
      const l = (geo.total * i) / N;
      geo.xs.push(ink.getPointAtLength(l).x); geo.ls.push(l);
    }
  };

  const lenAt = (x: number) => {
    const { xs, ls } = geo;
    if (x <= xs[0]) return 0;
    if (x >= xs[xs.length - 1]) return geo.total;
    let lo = 0, hi = xs.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] < x) lo = mid; else hi = mid; }
    const t = (x - xs[lo]) / (xs[hi] - xs[lo] || 1);
    return ls[lo] + (ls[hi] - ls[lo]) * t;
  };

  const render = () => {
    if (!geo.total) return;
    const pr = pre ? pre.progress() : 0, pin = move ? move.progress() : 0;
    const tip = Math.min(geo.endX, geo.start + (geo.anchor - geo.start) * pr + pin * geo.dist);
    const len = lenAt(tip);
    const off = String(geo.total - len);
    ink.style.strokeDashoffset = off;
    glow.style.strokeDashoffset = off;
    const p = ink.getPointAtLength(len);
    head.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    head.style.opacity = pr > 0.02 ? "1" : "0";

    stations.forEach((s, i) => {
      const on = tip >= geo.nodeX[i] - geo.lead;
      if (on !== s.hasAttribute("data-on")) {
        s.toggleAttribute("data-on", on);
        s.toggleAttribute("data-in", on); // Glyph lines draw in
      }
    });
    const eo = tip >= geo.endX - geo.lead * 1.4;
    if (eo !== endOn) { endOn = eo; end.toggleAttribute("data-on", eo); el.toggleAttribute("data-arrived", eo); }

    const reached = stations.filter((_, i) => tip >= geo.nodeX[i] - 1).length - 1;
    if (reached !== active) {
      active = reached;
      stations.forEach((s, i) => s.toggleAttribute("data-active", i === reached));
      const shown = Math.max(0, reached);
      countEl.textContent = pad(shown + 1);
      labels.forEach((l, i) => l.toggleAttribute("data-on", i === shown));
      ticks.forEach((t, i) => t.toggleAttribute("data-on", i <= reached));
    }
    const first = geo.nodeX[0], lastX = geo.nodeX[geo.nodeX.length - 1];
    miniFill.style.scale = `${gsap.utils.clamp(0, 1, (tip - first) / (lastX - first || 1)).toFixed(4)} 1`;
  };

  measure();
  ScrollTrigger.addEventListener("refreshInit", measure);
  el.setAttribute("data-mode", "track");

  // As the section rises into view, the line draws under the headline up to its anchor.
  const proxy = { p: 0 };
  pre = gsap.to(proxy, {
    p: 1, ease: "none", onUpdate: render,
    scrollTrigger: { trigger: el, start: "top 70%", end: "top top", scrub: 0.8, invalidateOnRefresh: true },
  });

  // Snap points (pin progress) where the line's head sits exactly on each station, plus the ends.
  const snapPoints = () => {
    const pts = [0, ...geo.nodeX.map((x) => (x - geo.anchor) / (geo.dist || 1)), 1].map((p) => gsap.utils.clamp(0, 1, p));
    return pts.filter((p, i) => i === 0 || p - pts[i - 1] > 0.005);
  };

  move = gsap.to(track, {
    x: () => -geo.dist, ease: "none",
    onUpdate: render,
    scrollTrigger: {
      trigger: el, start: "top top", end: () => `+=${geo.dist}`,
      // No scrub lag: the track is tied to the scroll (Lenis already smooths it on desktop), so a
      // snap that ends on a station ends there on screen too.
      pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
      onRefresh: render,
    },
  });

  // Snapping. It starts as soon as the reader's own input stops (90 ms after the last wheel or
  // touch), not when the smoothed scroll has finished drifting, and glides on to the next station
  // in the direction they were going: any nudge moves one full step, never half way.
  const st = move.scrollTrigger!;
  let dir = 1, idle = 0, snapping = false, touching = false;
  let tw: gsap.core.Tween | null = null;
  const yAt = (p: number) => st.start + p * (st.end - st.start);
  const snap = () => {
    if (touching) return;
    const y = window.scrollY;
    if (y <= st.start + 1 || y >= st.end - 1) return; // outside the pin: leave the page alone
    const value = (y - st.start) / (st.end - st.start || 1);
    const pts = snapPoints();
    const eps = 4 / (geo.dist || 1);
    let to = pts.find((p) => Math.abs(p - value) <= eps);
    if (to === undefined) to = dir > 0 ? pts.find((p) => p > value) ?? 1 : [...pts].reverse().find((p) => p < value) ?? 0;
    const ty = yAt(to);
    if (Math.abs(ty - y) < 1) return;
    const lenis = getLenis();
    const dist = Math.abs(ty - y);
    const duration = gsap.utils.clamp(0.85, 1.35, 0.7 + dist / 1400); // unhurried glide
    snapping = true;
    if (lenis) {
      lenis.scrollTo(ty, { duration, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.35 + (1 - Math.pow(1 - t, 3)) * 0.65, onComplete: () => { snapping = false; } });
    } else {
      const o = { y };
      tw?.kill();
      tw = gsap.to(o, { y: ty, duration, ease: "power2.inOut", onUpdate: () => window.scrollTo(0, o.y), onComplete: () => { snapping = false; } });
    }
  };
  const later = () => { window.clearTimeout(idle); idle = window.setTimeout(snap, 150); };
  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaY) < 1 && Math.abs(e.deltaX) < 1) return;
    snapping = false;
    dir = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) > 0 ? 1 : -1;
    later();
  };
  let ty0 = 0;
  const onTouchStart = (e: TouchEvent) => { touching = true; snapping = false; ty0 = e.touches[0].clientY; window.clearTimeout(idle); tw?.kill(); };
  const onTouchMove = (e: TouchEvent) => { const d = ty0 - e.touches[0].clientY; if (Math.abs(d) > 2) dir = d > 0 ? 1 : -1; };
  const onTouchEnd = () => { touching = false; };
  // Touch: native momentum carries on after the finger lifts; snap when the scroll has settled.
  const onScrollEnd = () => { if (!getLenis() && !snapping) snap(); };
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  ScrollTrigger.addEventListener("scrollEnd", onScrollEnd);

  // Depth: orbs drift slower than the track, chips a little faster.
  el.querySelectorAll<HTMLElement>("[data-station] [data-depth]").forEach((d) => {
    const k = parseFloat(d.dataset.depth || "0") * 26;
    gsap.fromTo(d, { x: k }, {
      x: -k, ease: "none",
      scrollTrigger: { trigger: d.closest("[data-station]") as HTMLElement, containerAnimation: move, start: "left right", end: "right left", scrub: true },
    });
  });

  // Keyboard: focusing a station (or the CTA) scrolls the page to where the line has just reached it.
  const onFocus = (e: FocusEvent) => {
    const t = e.target as HTMLElement;
    const li = t.closest<HTMLElement>("[data-station]");
    let x: number;
    if (li) x = geo.nodeX[Number(li.dataset.station)];
    else if (end.contains(t)) x = geo.endX;
    else return;
    const p = gsap.utils.clamp(0, 1, (x - geo.anchor) / (geo.dist || 1));
    const y = st.start + p * (st.end - st.start);
    if (Math.abs(window.scrollY - y) < 4) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y });
  };
  el.addEventListener("focusin", onFocus);
  ScrollTrigger.addEventListener("refresh", render);
  setTabbable(true);
  render();

  return () => {
    window.clearTimeout(idle);
    tw?.kill();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
    ScrollTrigger.removeEventListener("scrollEnd", onScrollEnd);
    ScrollTrigger.removeEventListener("refreshInit", measure);
    ScrollTrigger.removeEventListener("refresh", render);
    el.removeEventListener("focusin", onFocus);
    el.removeAttribute("data-mode");
    el.removeAttribute("data-arrived");
    setTabbable(false);
    pre?.kill(); move?.kill();
    [ink, glow].forEach((p) => { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; });
    stations.forEach((s) => { s.removeAttribute("data-active"); });
  };
}

/* --------------------------------------------------------------------------------------------- */
/* Phones and tablets: vertical lifeline                                                          */
/* --------------------------------------------------------------------------------------------- */
function setupVertical(el: HTMLElement) {
  const items = Array.from(el.querySelectorAll<HTMLElement>("[data-station]"));
  const end = el.querySelector<HTMLElement>("[data-lifeline-end]")!;
  const LINE = "64%"; // where on screen the line is drawing
  items.forEach((li) => {
    const fill = li.querySelector<HTMLElement>("[data-fill]");
    if (fill) {
      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: li, start: `top+=12 ${LINE}`, end: `bottom+=12 ${LINE}`, scrub: 0.5 },
      });
    }
    ScrollTrigger.create({
      trigger: li, start: `top+=12 ${LINE}`,
      onEnter: () => { li.setAttribute("data-on", ""); li.setAttribute("data-in", ""); },
      onLeaveBack: () => { li.removeAttribute("data-on"); li.removeAttribute("data-in"); },
    });
  });
  ScrollTrigger.create({
    trigger: end, start: `top+=12 ${LINE}`,
    onEnter: () => end.setAttribute("data-on", ""),
    onLeaveBack: () => end.removeAttribute("data-on"),
  });
}
