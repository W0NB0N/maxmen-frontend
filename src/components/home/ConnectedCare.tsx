"use client";
// Section · It's rarely just one thing (connected care).
// A night light-table: the glowing figure rises, six regions light up in pairs with frosted pill
// labels, pathways link them, and they converge into one plan card. Select any pill to read about
// it. The script is the connected-care prototype, ported: it draws the SVG links each frame while
// the section is on screen, and steps (no tweening) under reduced motion.
// Fog lifting pass: a night light field (drifts toward the pointer) with grain behind the stage, soft
// mist bands into the Bone sections before and after, glyph tiles (orb + frosted plane + hairline) on
// the pills and plan rows, and the pill button system for both actions.
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useBooking } from "@/components/booking/BookingProvider";
import { Btn, BtnInner, btnClass } from "@/components/ui/Btn";
import { Field } from "@/components/atmosphere/Field";
import glyph from "@/components/atmosphere/Glyph.module.css";
import { site } from "@/content/site";
import type { Program } from "@/content/site";
import "./connected-care.css";
import { PriceTag } from "@/components/ui/PriceTag";

/** A glyph tile (the illustration language) with a custom drawing; size comes from CSS (--s). */
function CcGlyph({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={`${glyph.glyph} cc-gl ${className ?? ""}`} data-tone="night" data-draw aria-hidden="true">
      <span className={glyph.orb} />
      <span className={glyph.plane} />
      <svg viewBox="0 0 24 24" className={glyph.line} focusable="false"><g>{children}</g></svg>
    </span>
  );
}

type Sv = "wl" | "sh";
const SV: Record<Sv, { k: string; program: Program; plan: string; body: string; ic: ReactNode }> = {
  wl: { k: "Weight loss", program: "weight-loss", plan: "Weight, food and everyday habits",
    body: "Medical guidance, nutrition and everyday habits in one plan, adjusted as your body responds.",
    // A bathroom scale: body, dial, needle.
    ic: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M7.5 9.5a4.5 4.5 0 0 1 9 0" /><path d="M12 9.5l1.8-2.2" /><path d="M8 16.5h8" /></> },
  sh: { k: "Sexual health", program: "sexual-health", plan: "Private, expert-led sexual wellness",
    body: "Speak privately with a doctor, get a plan built around you, and keep follow-ups going as things change.",
    // Two linked rings: a couple, closeness.
    ic: <><circle cx="9" cy="12" r="5.5" /><circle cx="15" cy="12" r="5.5" /></> },
};
const F: { k: string; s: string; f: string; sv: Sv; side: "l" | "r"; y: string; body: string; ic: ReactNode }[] = [
  { k: "Brain", s: "Brain", f: "Sleep, stress and mood", sv: "sh", side: "r", y: "9.6%",
    body: "Sleep, stress and mood shape appetite, energy and desire. The brain also sends the signals behind arousal, so how you feel can affect sexual function.",
    ic: <><path d="M9.5 4.5a3 3 0 0 0-3 2.6 3 3 0 0 0-2 4.9 3 3 0 0 0 1.5 4.7 3 3 0 0 0 3.5 2.8V4.5ZM14.5 4.5a3 3 0 0 1 3 2.6 3 3 0 0 1 2 4.9 3 3 0 0 1-1.5 4.7 3 3 0 0 1-3.5 2.8V4.5Z" /></> },
  { k: "Heart", s: "Heart", f: "Circulation", sv: "sh", side: "r", y: "24.5%",
    body: "Healthy blood flow supports the whole body, including erections. Over time, excess weight can strain the heart and blood vessels.",
    ic: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /><path d="M8 12h2l1-2 2 4 1-2h2" /></> },
  { k: "Abdomen", s: "Abdomen", f: "Belly fat and insulin", sv: "wl", side: "r", y: "38.2%",
    body: "Fat stored deep around the organs is linked to insulin resistance, which can affect energy, weight and hormone balance.",
    ic: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3" /></> },
  { k: "Liver", s: "Liver", f: "Fatty liver", sv: "wl", side: "l", y: "31.6%",
    body: "Excess weight can lead to fat building up in the liver, a common sign of metabolic strain that often has no symptoms early on.",
    ic: <><path d="M3.5 10c0-3.3 4.4-5.5 10-5.5 4.2 0 7 1.6 7 4.5 0 4-4.3 9.5-9.5 10.5-4.2.3-7.5-5-7.5-9.5Z" /></> },
  { k: "Pelvic region", s: "Pelvic", f: "Sexual function", sv: "sh", side: "l", y: "45.4%",
    body: "Erectile function depends on blood flow, nerves and hormones, which is why weight, heart health and stress can all play a part.",
    ic: <><path d="M3 12h4l2-5 4 10 2-5h6" /></> },
  { k: "Lower body", s: "Joints", f: "Joints and mobility", sv: "wl", side: "l", y: "53%",
    body: "Extra weight adds load to the hips and knees, which can make activity harder, and staying active is part of managing weight.",
    ic: <><path d="M8 3v6.5a4 4 0 0 0 8 0V3M10 21h4M12 13.5V21" /></> },
];
const REGIONS = [
  { x: "50%", y: "9.6%", s: "10%" }, { x: "53.5%", y: "26.8%", s: "9%" }, { x: "50%", y: "38.2%", s: "12%" },
  { x: "44.2%", y: "31.6%", s: "9.5%" }, { x: "50%", y: "45.4%", s: "8.5%" }, { x: "40.6%", y: "51.6%", s: "9.5%" },
];
const E: [number, number][] = [[0, 1], [1, 4], [1, 2], [2, 3], [2, 4], [2, 5], [0, 4]];
const GROUPS = [[0, 1], [2, 3], [4, 5]];

export function ConnectedCare() {
  const root = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();
  const bookRef = useRef(openBooking);
  bookRef.current = openBooking;
  const svRef = useRef<Sv | null>(null);

  useEffect(() => {
    const sec = root.current;
    if (!sec) return;
    const $ = (id: string) => sec.querySelector<HTMLElement>(`#cc-${id}`)!;
    const stage = $("stage"), svg = sec.querySelector<SVGSVGElement>("#cc-links")!, chipsEl = $("chips"), figure = $("figure");
    const regions = Array.from(sec.querySelectorAll<HTMLElement>(".cc-region"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !document.documentElement.classList.contains("motion");
    const narrow = window.matchMedia("(max-width: 1180px)");
    const S = { draw: F.map(() => 0), lit: F.map(() => 0), net: 0, conv: 0, dim: 0 } as { draw: number[]; lit: number[]; net: number; conv: number; dim: number };
    let active: number | null = null;
    let activeSv: Sv | null = null;

    const cpos = Array.from(sec.querySelectorAll<HTMLElement>(".cc-cpos"));
    const chips = Array.from(sec.querySelectorAll<HTMLButtonElement>(".cc-chip"));
    const rows = Array.from(sec.querySelectorAll<HTMLButtonElement>(".cc-row"));

    function placeChips() {
      const m = narrow.matches;
      cpos.forEach((c, i) => {
        const f = F[i];
        c.style.setProperty("--y", f.y);
        const edge = m ? "calc(50% - 50vw + 10px)" : "75.5%", right = f.side === "r";
        const useLeft = m ? !right : right;
        c.style.setProperty("--x", useLeft ? edge : "auto");
        c.style.setProperty("--r", useLeft ? "auto" : edge);
      });
    }
    placeChips();

    const NS = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const grp = (c?: string) => { const g = document.createElementNS(NS, "g"); if (c) g.setAttribute("class", c); svg.appendChild(g); return g; };
    const mk = (g: SVGGElement, c: string) => { const p = document.createElementNS(NS, "path"); p.setAttribute("class", c); p.setAttribute("pathLength", "1"); g.appendChild(p); return p; };
    type Trio = { g: SVGGElement; glow: SVGPathElement; core: SVGPathElement; flow: SVGPathElement; dot?: SVGCircleElement };
    const trio = (g: SVGGElement): Trio => ({ g, glow: mk(g, "glow"), core: mk(g, "core"), flow: mk(g, "flow") });
    const net = E.map(() => trio(grp("net")));
    const links = F.map(() => { const o = trio(grp()); o.dot = document.createElementNS(NS, "circle"); o.dot.setAttribute("r", "3"); o.dot.setAttribute("fill", "#effcf6"); o.g.appendChild(o.dot); return o; });
    const conv = F.map(() => trio(grp()));
    const node = grp();
    node.innerHTML = '<circle r="16" fill="#8EE6CF" opacity=".18"/><circle r="4.5" fill="#f2fdf8"/>';

    const ctr = (el: Element, sr: DOMRect) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top }; };
    function setP(o: Trio, d: string, p: number, flowOn: boolean) {
      for (const k of ["glow", "core", "flow"] as const) o[k].setAttribute("d", d);
      const off = String(1 - p);
      o.glow.style.strokeDasharray = o.core.style.strokeDasharray = "1 1";
      o.glow.style.strokeDashoffset = o.core.style.strokeDashoffset = off;
      o.flow.style.opacity = p > 0.98 && flowOn ? "0.9" : "0";
    }
    function render() {
      const sr = stage.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
      const plan = $("plan").getBoundingClientRect(), stacked = narrow.matches, sel = active !== null;
      const T = stacked ? { x: plan.left + plan.width / 2 - sr.left, y: plan.top - sr.top } : { x: plan.right - sr.left, y: plan.top + 44 - sr.top };
      const R = regions.map((r) => ctr(r, sr));
      F.forEach((f, i) => {
        const c = chips[i].getBoundingClientRect(), left = f.side === "l";
        const A = { x: (left ? c.right : c.left) - sr.left, y: c.top + c.height / 2 - sr.top }, dx = R[i].x - A.x;
        const L = links[i];
        setP(L, `M${A.x},${A.y} C${A.x + dx * 0.55},${A.y} ${R[i].x - dx * 0.25},${R[i].y} ${R[i].x},${R[i].y}`, S.draw[i], sel ? i === active : S.lit[i] > 0.6);
        L.dot!.setAttribute("cx", String(R[i].x)); L.dot!.setAttribute("cy", String(R[i].y)); L.dot!.setAttribute("opacity", String(S.draw[i]));
        const base = (0.3 + 0.7 * S.lit[i]) * (1 - S.dim * (stacked ? 1 : 0.6));
        L.g.style.opacity = String(sel ? (i === active ? 1 : 0.15) : base);
        regions[i].style.opacity = String(sel ? (i === active ? 1 : 0.18 * S.draw[i] + 0.1 * S.conv) : Math.max(S.draw[i] * (0.22 + 0.78 * S.lit[i]), S.conv * 0.6));
        const d = stacked
          ? `M${R[i].x},${R[i].y} C${R[i].x},${R[i].y + (T.y - R[i].y) * 0.55} ${T.x},${T.y - (T.y - R[i].y) * 0.45} ${T.x},${T.y}`
          : `M${R[i].x},${R[i].y} C${R[i].x - (R[i].x - T.x) * 0.45},${R[i].y} ${T.x + (R[i].x - T.x) * 0.35},${T.y} ${T.x},${T.y}`;
        setP(conv[i], d, S.conv, true);
        conv[i].g.style.opacity = String(sel ? (i === active ? 1 : 0.2) : 0.8);
      });
      E.forEach(([a, b], j) => {
        const p = R[a], q = R[b], mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, dx = q.x - p.x, dy = q.y - p.y, k = j % 2 ? 0.22 : -0.22;
        const on = sel && (a === active || b === active);
        setP(net[j], `M${p.x},${p.y} Q${mx - dy * k},${my + dx * k} ${q.x},${q.y}`, sel ? (on ? 1 : S.net) : S.net, true);
        net[j].g.style.opacity = String(sel ? (on ? 1 : 0.12) : 1 - S.conv * 0.5);
        net[j].g.classList.toggle("on", on);
      });
      node.setAttribute("transform", `translate(${T.x},${T.y}) scale(${S.conv})`);
      node.style.opacity = String(S.conv);
    }

    const linked = (i: number) => E.filter((e) => e.includes(i)).map((e) => F[e[0] === i ? e[1] : e[0]].k.toLowerCase());
    const setSv = (k: Sv | null) => { svRef.current = k; };
    function select(i: number) {
      active = i === active ? null : i;
      const on = active !== null;
      chips.forEach((c, j) => c.setAttribute("aria-pressed", String(j === active)));
      chipsEl.classList.toggle("cc-dim", on);
      regions.forEach((r, j) => r.classList.toggle("on", j === active));
      links.forEach((l, j) => l.g.classList.toggle("on", j === active));
      $("panel").classList.toggle("has", on); stage.classList.toggle("sel", on);
      $("hint").hidden = on; $("detail").hidden = !on;
      if (on) {
        const f = F[active!], sv = SV[f.sv], l = linked(active!);
        $("dTitle").textContent = f.k; $("dFac").textContent = f.f; $("dBody").textContent = f.body;
        $("dRel").textContent = "Can be linked with: " + l.slice(0, -1).join(", ") + (l.length > 1 ? " and " : "") + l[l.length - 1] + ".";
        $("dCtaLabel").textContent = `Start with ${sv.k.toLowerCase()}`;
        $("dCta").dataset.k = f.sv;
        activeSv = null; rows.forEach((r) => r.setAttribute("aria-pressed", "false")); $("note").hidden = true; setSv(f.sv);
      } else setSv(activeSv);
      if (reduce) render();
    }
    function selectSv(k: Sv) {
      activeSv = activeSv === k ? null : k;
      rows.forEach((r) => r.setAttribute("aria-pressed", String(r.dataset.k === activeSv)));
      const note = $("note"); note.hidden = !activeSv; if (activeSv) note.textContent = SV[activeSv].body;
      if (active !== null) select(active);
      setSv(activeSv);
    }
    const onChip = (e: Event) => select(+(e.currentTarget as HTMLElement).dataset.i!);
    const onRow = (e: Event) => selectSv((e.currentTarget as HTMLElement).dataset.k as Sv);
    const onClose = () => { if (active !== null) select(active); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && active !== null) select(active); };
    const onDCta = () => { const k = $("dCta").dataset.k as Sv | undefined; bookRef.current(k ? SV[k].program : undefined); };
    chips.forEach((c) => c.addEventListener("click", onChip));
    rows.forEach((r) => r.addEventListener("click", onRow));
    $("close").addEventListener("click", onClose);
    $("dCta").addEventListener("click", onDCta);
    window.addEventListener("keydown", onKey);

    let st: ScrollTrigger | null = null;
    const onResize = () => { placeChips(); render(); if (st) ScrollTrigger.refresh(); };
    const ro = new ResizeObserver(() => requestAnimationFrame(onResize));
    ro.observe(stage);
    narrow.addEventListener("change", onResize);

    const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 64;
    function liftPx() {
      if (!narrow.matches) return 0;
      const H = $("figbox").offsetHeight, vh = stage.clientHeight, ph = $("plan").offsetHeight;
      const need = navH() + 190 + 0.51 * H - (vh - 12 - ph) + 20;
      return -Math.min(Math.max(0, need), 190);
    }

    const killers: (() => void)[] = [];
    const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut", immediateRender: false } });
    const vh = () => stage.clientHeight;
    gsap.set(chips, { autoAlpha: 0 });
    tl.to({}, { duration: 1 }, 0);
    tl.fromTo(stage, { "--rise": () => vh() * 0.09 + "px" }, { "--rise": "0px", duration: 0.5, ease: "power1.out" }, 0);
    GROUPS.forEach((g, n) => {
      const t = 0.05 + n * 0.16;
      g.forEach((i, m) => {
        tl.call(() => { chips[i].dataset.in = ""; }, undefined, t + m * 0.025)
          .fromTo(chips[i], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, t + m * 0.025)
          .fromTo(S.draw, { [i]: 0 }, { [i]: 1, duration: 0.08 }, t + 0.02 + m * 0.025)
          .fromTo(S.lit, { [i]: 0 }, { [i]: 1, duration: 0.05 }, t + 0.02 + m * 0.025);
        if (n < 2) tl.fromTo(S.lit, { [i]: 1 }, { [i]: 0.25, duration: 0.05 }, t + 0.15);
      });
    });
    tl.fromTo(S.lit, { 4: 1, 5: 1 }, { 4: 0.3, 5: 0.3, duration: 0.05 }, 0.53)
      .fromTo(S, { net: 0 }, { net: 1, duration: 0.12 }, 0.53)
      .fromTo(S.lit, { 2: 0.25, 4: 0.3 }, { 2: 0.85, 4: 0.85, duration: 0.05 }, 0.6)
      .fromTo($("panel"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.05 }, 0.68)
      .fromTo(S.lit, { 2: 0.85, 4: 0.85 }, { 2: 0.4, 4: 0.4, duration: 0.05 }, 0.7)
      .fromTo(S, { dim: 0 }, { dim: 1, duration: 0.12 }, 0.7)
      .fromTo(S, { conv: 0 }, { conv: 1, duration: 0.16 }, 0.72)
      .fromTo($("figdim"), { autoAlpha: 1 }, { autoAlpha: 0.82, duration: 0.14 }, 0.72)
      .fromTo(stage, { "--rise": "0px" }, { "--rise": () => liftPx() + "px", duration: 0.14 }, 0.72)
      .fromTo($("copy"), { autoAlpha: 1 }, { autoAlpha: () => (narrow.matches ? 0 : 1), duration: 0.06 }, 0.72)
      .fromTo(chipsEl, { autoAlpha: 1 }, { autoAlpha: () => (narrow.matches ? 0 : 0.85), duration: 0.08 }, 0.74)
      .call(() => { $("plan").dataset.in = ""; }, undefined, 0.8)
      .fromTo($("plan"), { autoAlpha: 0, y: 36, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.12, ease: "power3.out" }, 0.8);

    if (reduce) {
      // No tweening: jump between the same steps as the reader scrolls.
      const STEPS: [number, number][] = [[0, 0.14], [0.18, 0.3], [0.34, 0.46], [0.5, 0.66], [0.68, 1]];
      st = ScrollTrigger.create({
        trigger: sec, start: "top top", end: "bottom bottom", invalidateOnRefresh: true,
        onUpdate: (s) => { let v = STEPS[0][1]; for (const [a, b] of STEPS) if (s.progress >= a) v = b; if (tl.progress() !== v) { tl.progress(v); render(); } },
      });
      tl.progress(0.14);
      const r = () => requestAnimationFrame(render);
      window.addEventListener("resize", r);
      killers.push(() => window.removeEventListener("resize", r));
    } else {
      gsap.set(figure, { autoAlpha: 0, scale: 0.97, filter: "blur(14px)" });
      gsap.set([$("title"), $("sub")], { autoAlpha: 0, y: 18 });
      gsap.set($("panel"), { autoAlpha: 0 });
      const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
        .to(figure, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.9, clearProps: "filter" })
        .to($("title"), { autoAlpha: 1, y: 0, duration: 1.1 }, 0.35)
        .to($("sub"), { autoAlpha: 1, y: 0, duration: 1 }, 0.8)
        .to($("panel"), { autoAlpha: 1, duration: 0.9 }, 1.5)
        .add(() => { gsap.to(figure, { scale: 1.006, y: -5, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 }); }, 1.9);
      sec.querySelectorAll(".cc-float").forEach((el, i) => gsap.to(el, { y: -4, duration: 3.2 + (i % 3) * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.45 }));
      tl.progress(0);
      // The intro plays as the section arrives; the scroll story then takes over.
      const enter = ScrollTrigger.create({ trigger: sec, start: "top 70%", once: true, onEnter: () => intro.play() });
      // Draw the links every frame only while the stage is on screen.
      const tick = () => render();
      const vis = ScrollTrigger.create({
        trigger: sec, start: "top bottom", end: "bottom top",
        onToggle: (s) => { if (s.isActive) gsap.ticker.add(tick); else gsap.ticker.remove(tick); },
      });
      st = ScrollTrigger.create({
        trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.8, animation: tl, invalidateOnRefresh: true,
        onUpdate: (s) => { if (s.progress > 0.04 && intro.progress() < 1) intro.progress(1); },
      });
      killers.push(() => { enter.kill(); vis.kill(); gsap.ticker.remove(tick); intro.kill(); gsap.killTweensOf(figure); });
    }
    render();

    return () => {
      killers.forEach((k) => k());
      st?.kill(); tl.kill();
      ro.disconnect();
      narrow.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKey);
      gsap.killTweensOf(sec.querySelectorAll(".cc-float"));
    };
  }, []);

  return (
    <section className="cc-wrap" id="connected" aria-labelledby="cc-title">
      {/* Mist band: the Bone page thickens into night before the stage pins. */}
      <span className="cc-seam" data-edge="top" aria-hidden="true" />
      <div ref={root} className="cc-scrolly">
        <div className="cc-stage" id="cc-stage" data-pointer>
          <Field tone="night" className="cc-field" />
          <div className="cc-figbox" id="cc-figbox">
            <div className="cc-figdim" id="cc-figdim">
              <div className="cc-figure" id="cc-figure">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/figure-full.webp" alt="A translucent glowing figure of a man, shown from head to upper thighs" width={1024} height={1536} />
                {REGIONS.map((r, i) => (
                  <div key={i} className="cc-region" style={{ "--x": r.x, "--y": r.y, "--s": r.s } as React.CSSProperties}><b /></div>
                ))}
              </div>
            </div>
          </div>

          <svg className="cc-links" id="cc-links" aria-hidden="true" />
          <div className="cc-figbox cc-chipbox" id="cc-chips">
            {F.map((f, i) => (
              <div key={f.k} className="cc-cpos" data-i={i}>
                <div className="cc-float">
                  <button className="cc-chip" type="button" aria-pressed="false" data-i={i} aria-controls="cc-panel" aria-label={`${f.k}: ${f.f}`} data-glyph-host>
                    <CcGlyph>{f.ic}</CcGlyph>
                    <span><strong><span className="long">{f.k}</span><span className="short">{f.s}</span></strong><small>{f.f}</small></span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cc-copy" id="cc-copy">
            <h2 id="cc-title" className="heading">It&apos;s rarely just <em>one</em> thing.</h2>
            <p id="cc-sub">Weight, sleep, stress and sexual health are often linked. So we look at all of it, and build one plan around you.</p>
          </div>

          <div className="cc-panel cc-glass" id="cc-panel" aria-live="polite">
            <p className="hint cc-hint" id="cc-hint">
              <span className="cc-hint-dot" aria-hidden="true" />
              <span className="long">Scroll to see six areas of health light up, or select one to learn more.</span>
              <span className="short">Tap an area to learn more, or keep scrolling.</span>
            </p>
            <button className="close" id="cc-close" aria-label="Clear selection" type="button">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7 7 17M7 7l10 10" /></svg>
            </button>
            <div id="cc-detail" hidden>
              <h3 id="cc-dTitle" />
              <p className="fac" id="cc-dFac" />
              <p id="cc-dBody" />
              <p className="rel" id="cc-dRel" />
              <button type="button" className={btnClass({ variant: "ghostLight", size: "sm", className: "cc-link" })} id="cc-dCta" data-btn="">
                <BtnInner><span id="cc-dCtaLabel" /></BtnInner>
              </button>
            </div>
          </div>

          <div className="cc-plan cc-glass" id="cc-plan" aria-labelledby="cc-planTitle">
            <span className="cc-plan-orb" aria-hidden="true" />
            <h3 id="cc-planTitle">One plan, built around <em className="cc-em">you.</em></h3>
            <p className="lede">Weight, lifestyle and sexual health are often linked. Your plan looks at them together.</p>
            <div className="cc-rows" id="cc-rows">
              {(["wl", "sh"] as Sv[]).map((k) => (
                <button key={k} className="cc-row" type="button" aria-pressed="false" data-k={k} data-glyph-host>
                  <CcGlyph>{SV[k].ic}</CcGlyph>
                  <b>{SV[k].k}</b>
                  <span>{SV[k].plan}</span>
                </button>
              ))}
            </div>
            <p className="cc-note" id="cc-note" aria-live="polite" hidden />
            <p className="cc-fine">These links show what can happen, not what will. Everyone is different, and a highlighted area is not a diagnosis.</p>
            <div className="cc-book">
              <Btn variant="primary" block aria-haspopup="dialog"
                onClick={() => openBooking(svRef.current ? SV[svRef.current].program : undefined)}>
                {site.cta.label}
              </Btn>
              <PriceTag tone="light" className="cc-price" />
            </div>
          </div>
        </div>
      </div>
      {/* And back out: night thins into the Bone of the next section. */}
      <span className="cc-seam" data-edge="bottom" aria-hidden="true" />
    </section>
  );
}
