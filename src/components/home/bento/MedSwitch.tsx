"use client";
// "Medication only if you need it": a bento tile. A finger points up at a switch from behind reeded
// glass; the switch is off. Tapping the tile (or the switch) turns it on: the glass straightens and
// the scene clears to unbranded medicine packaging, and the note changes to say a doctor decides,
// with you. Tap again to turn it off. While off, the finger leans in now and then and nudges the knob.
// Ported from the "Bento card: medication switch" prototype (new_frontend/maxmen · Bento card_
// medication switch). The glass is the shared reeded glass (atmosphere/reededOptics.ts) drawing both
// photos; without WebGL, CSS frost and ribs over the photos. Reduced motion: no idle nudge, instant changes.
import { useEffect, useRef, useState } from "react";
import { mountReededGlass } from "@/components/atmosphere/reededOptics";
import fl from "@/components/home/FitsLife.module.css";
import s from "./MedSwitch.module.css";

type Skin = "master" | "sh" | "wl";
type Props = {
  area: string;
  i: number;
  skin?: Skin;
  /** Which packaging the cleared glass reveals (each page has its own): defaults to the skin's. */
  photo?: Skin;
  /** Title with one *accent* word. */
  title: string;
  off: string;
  on: string;
  stateOff: string;
  stateOn: string;
  label: string;
};

const DIR = "/photos/bento/med/";
const REVEAL: Record<Skin, string> = { master: "meds-home.webp", sh: "meds-sh.webp", wl: "meds-wl.webp" };
const SKIN: Record<Skin, { light: number; frost: string; frostAmt: number; tint: string; tintAmt: number }> = {
  master: { light: 1, frost: "#F5F7F5", frostAmt: 0.14, tint: "#000000", tintAmt: 0 },
  sh: { light: 0, frost: "#121C2E", frostAmt: 0.18, tint: "#3A5486", tintAmt: 0.42 },
  wl: { light: 1, frost: "#F4EDE4", frostAmt: 0.12, tint: "#000000", tintAmt: 0 },
};

const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
  const im = new Image(); im.decoding = "async"; im.onload = () => res(im); im.onerror = rej; im.src = src;
});

function Title({ text }: { text: string }) {
  const parts = text.split("*");
  return <>{parts.map((p, k) => (k % 2 ? <em key={k}>{p}</em> : p))}</>;
}

export function MedSwitch({ area, i, skin = "master", photo, title, off, on, stateOff, stateOn, label }: Props) {
  const [isOn, setOn] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sw = useRef<HTMLButtonElement>(null);
  const target = useRef(0);
  const kick = useRef<() => void>(() => {});

  useEffect(() => { target.current = isOn ? 1 : 0; kick.current(); }, [isOn]);

  useEffect(() => {
    const el = card.current, cv = canvas.current, sb = sw.current;
    if (!el || !cv || !sb) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const k = SKIN[skin];
    const glass = mountReededGlass(cv, {
      light: !!k.light, rib: 19, smear: 0.022, grain: 0.035, pull: 0.015,
      frost: k.frost, frostAmt: k.frostAmt, tint: k.tint, tintAmt: k.tintAmt,
    });
    if (!glass) return;
    let alive = true, raf = 0, visible = true, ready = false, clear = target.current;
    let last = performance.now();
    const t0 = last;
    const imgs: { finger?: HTMLImageElement; reveal?: HTMLImageElement } = {};
    const offs: (() => void)[] = [];

    // Cover-fit both photos; the finger is placed so its tip lands just under the switch.
    const fit = () => {
      const { w: W, h: H } = glass.resize(1.75);
      glass.setOptions({ rib: W < 380 ? 16 : 19 });
      const f = imgs.finger!, s1 = Math.max(W / f.width, H / f.height) * 1.14, fw = f.width * s1, fh = f.height * s1;
      const cr = el.getBoundingClientRect(), sr = sb.getBoundingClientRect();
      const tipY = sr.bottom - cr.top + 10, tipX = sr.left - cr.left + sr.width / 2;
      glass.setFit(0, [tipX - 0.52 * fw, tipY - 0.45 * fh, fw, fh]);
      const p = imgs.reveal!, s2 = Math.max(W / p.width, H / p.height), pw = p.width * s2, ph = p.height * s2;
      glass.setFit(1, [(W - pw) / 2, (H - ph) / 2, pw, ph]);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      clear += (target.current - clear) * (1 - Math.exp(-dt * 4.2));
      if (Math.abs(target.current - clear) < 0.002 || reduce.matches) clear = target.current;
      // the idle "tap": the finger leans in with the knob (a CSS-animated custom property)
      const tap = parseFloat(getComputedStyle(el).getPropertyValue("--tap")) || 0;
      glass.draw((now - t0) / 1000, { clear, shift: [0, tap * el.clientHeight * 0.02], damp: 1 - clear });
      if (visible && !reduce.matches && alive) raf = requestAnimationFrame(frame);
    };
    kick.current = () => { if (ready && !raf && alive) raf = requestAnimationFrame(frame); };

    (async () => {
      try {
        const [finger, reveal] = await Promise.all([load(DIR + "finger.webp"), load(DIR + REVEAL[photo ?? skin])]);
        if (!alive) return;
        imgs.finger = finger; imgs.reveal = reveal;
        glass.setPhoto(0, { image: finger, fit: [0, 0, 1, 1] });
        glass.setPhoto(1, { image: reveal, fit: [0, 0, 1, 1] });
      } catch { return; }
      ready = true; fit(); frame(performance.now());
      el.dataset.gl = "";
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick.current(); });
      io.observe(el);
      let t = 0;
      const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => { fit(); kick.current(); }, 60); });
      ro.observe(el);
      offs.push(() => { io.disconnect(); ro.disconnect(); clearTimeout(t); });
    })();

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      glass.point({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
    };
    const leave = () => glass.point(null);
    const onReduce = () => kick.current();
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    reduce.addEventListener("change", onReduce);

    return () => {
      alive = false; cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
      reduce.removeEventListener("change", onReduce);
      offs.forEach((f) => f());
      glass.destroy();
      delete el.dataset.gl;
    };
  }, [skin, photo]);

  const toggle = () => setOn((v) => !v);

  return (
    <li className={`${fl.cell} ${fl[area]}`} data-med data-reveal style={{ "--i": i } as React.CSSProperties}>
      <div ref={card} className={`${fl.tile} ${s.med} grain`} data-tile data-skin={skin} data-on={isOn || undefined} onClick={toggle}>
        <div className={s.reveal} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={DIR + REVEAL[photo ?? skin]} alt="" loading="lazy" decoding="async" />
        </div>
        <div className={s.glass} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.fallback} src={DIR + "finger.webp"} alt="" loading="lazy" decoding="async" />
          <div className={s.frost} />
          <div className={s.lines} />
        </div>
        <canvas ref={canvas} className={s.gl} aria-hidden="true" />
        <div className={s.scrim} aria-hidden="true" />

        <div className={`${fl.copy} ${s.copy}`}>
          <h3 className={`${fl.cardTitle} ${s.title}`}><Title text={title} /></h3>
          <div className={s.notes}>
            <p className={`${fl.cardNote} ${s.note}`} data-note="off" aria-hidden={isOn}>{off}</p>
            <p className={`${fl.cardNote} ${s.note}`} data-note="on" aria-hidden={!isOn}>{on}</p>
          </div>
        </div>

        <div className={s.ctl}>
          <span className={s.state} aria-live="polite">{isOn ? stateOn : stateOff}</span>
          <button ref={sw} className={s.sw} type="button" role="switch" aria-checked={isOn} aria-label={label}
            onClick={(e) => { e.stopPropagation(); toggle(); }}>
            <span className={s.knob} aria-hidden="true" />
          </button>
        </div>

        <span className={fl.sheen} aria-hidden="true" />
        <span className={fl.edge} aria-hidden="true" />
      </div>
    </li>
  );
}
