"use client";
// Read your body, honestly. The weight-loss page's own instrument, set in the site's glass:
//  - left, a frosted card: two tape dials (drag, flick, wheel, arrow keys or the − / + buttons) and,
//    under them, today's weight → a first goal, and a round seal with the difference;
//  - right, a night-glass gauge: your BMI on the Indian bands, the needle and the active band lit,
//    the global label beside the Indian one, the healthy range, and the call to book.
// The estimate: X = min(weight above the top of the Indian healthy range (BMI 22.9), 10% of weight),
// at 0.5 kg a week (4.33 weeks a month). No claim inside the healthy range.
// Nothing leaves the screen: all of it is arithmetic in this component.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Field } from "@/components/atmosphere/Field";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { site } from "@/content/site";
import { bodyCheck as C } from "@/content/weight-loss";
import styles from "./BodyCheck.module.css";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ftin = (cm: number) => { const t = Math.round(cm / 2.54); return [Math.floor(t / 12), t % 12] as const; };
const BMI_MIN = 15, BMI_MAX = 35;

/* ---- Bend slider ------------------------------------------------------------------------------
   A fine ruler over a line, and a knob under the line. The line bends up over the knob (a soft
   bump that rises when you reach for it and lifts the ticks above it), the nearest label lights,
   and the knob trails your finger a touch, so the dial feels like it has weight.
   Drag anywhere on it, tap a spot, use arrow keys, or the − / + buttons. */
type Tick = { at: number; major?: boolean; label?: string };
type BendProps = {
  id: string; label: string; value: number; min: number; max: number; ticks: Tick[];
  show: React.ReactNode; valueText: string; onChange: (v: number) => void;
};
const LINE = 50, PAD = 22, KNOB = 19;

function Bend({ id, label, value, min, max, ticks, show, valueText, onChange }: BendProps) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const halo = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState(0);
  const s = useRef({ x: -1, tx: 0, a: 6, ta: 6, raf: 0, drag: -1, hover: false, w: 0 });
  const span = max - min;
  const xOf = useCallback((v: number) => PAD + ((v - min) / span) * (s.current.w - 2 * PAD), [min, span]);
  const vOf = useCallback((x: number) => clamp(min + ((x - PAD) / (s.current.w - 2 * PAD)) * span, min, max), [min, max, span]);

  // Draw one frame: the bump follows the knob; ticks and labels near it lift with the line.
  const paint = useCallback(() => {
    const st = s.current, W = st.w;
    if (!W || !path.current || !svg.current) return;
    const bump = (x: number) => st.a * Math.exp(-Math.pow((x - st.x) / 26, 2));
    let d = "";
    for (let x = 0; x <= W; x += 4) d += `${x ? "L" : "M"}${x} ${(LINE - bump(x)).toFixed(2)}`;
    path.current.setAttribute("d", d);
    svg.current.querySelectorAll<SVGGElement>("[data-x]").forEach((g) => {
      const x = Number(g.dataset.x);
      g.style.transform = `translateY(${(-bump(x) * 0.9).toFixed(2)}px)`;
      g.toggleAttribute("data-near", Math.abs(x - st.x) < 18);
    });
    const ky = LINE - st.a + KNOB + 3;
    if (knob.current) knob.current.style.transform = `translate(${st.x - KNOB}px, ${ky - KNOB}px)`;
    if (halo.current) { halo.current.style.transform = `translate(${st.x}px, ${LINE - st.a}px)`; halo.current.style.opacity = String(Math.min(1, (st.a - 4) / 12)); }
  }, []);

  const loop = useCallback(() => {
    const st = s.current;
    cancelAnimationFrame(st.raf);
    const step = () => {
      st.x += (st.tx - st.x) * (st.drag >= 0 ? 0.35 : 0.2);
      st.a += (st.ta - st.a) * 0.18;
      paint();
      if (Math.abs(st.tx - st.x) > 0.1 || Math.abs(st.ta - st.a) > 0.05) st.raf = requestAnimationFrame(step);
      else { st.x = st.tx; st.a = st.ta; paint(); }
    };
    st.raf = requestAnimationFrame(step);
  }, [paint]);

  const lift = useCallback(() => { const st = s.current; st.ta = st.drag >= 0 ? 16 : st.hover ? 10 : 6; loop(); }, [loop]);

  // Size, and follow the value when it changes from outside the drag (buttons, keys, unit switch).
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => { s.current.w = el.clientWidth; setW(el.clientWidth); });
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(s.current.raf); };
  }, []);
  useEffect(() => {
    const st = s.current;
    if (!w) return;
    if (st.drag < 0) st.tx = xOf(value);
    if (st.x < 0) { st.x = st.tx; paint(); } else loop();
  }, [value, w, xOf, loop, paint]);

  const at = (e: React.PointerEvent) => e.clientX - box.current!.getBoundingClientRect().left;
  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    st.drag = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId);
    st.tx = clamp(at(e), PAD, st.w - PAD); onChange(Math.round(vOf(st.tx))); lift();
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (st.drag !== e.pointerId) return;
    st.tx = clamp(at(e), PAD, st.w - PAD);
    const v = Math.round(vOf(st.tx));
    if (v !== Math.round(value) && e.pointerType === "touch" && navigator.vibrate) navigator.vibrate(2);
    onChange(v); loop();
  };
  const up = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (st.drag !== e.pointerId) return;
    st.drag = -1; st.tx = xOf(Math.round(vOf(st.tx))); lift(); // settle on the whole number
  };
  const key = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 };
    if (e.key in map) { e.preventDefault(); onChange(clamp(Math.round(value) + map[e.key], min, max)); }
    if (e.key === "Home") { e.preventDefault(); onChange(min); }
    if (e.key === "End") { e.preventDefault(); onChange(max); }
  };

  // − / +: a tap moves one; holding repeats.
  const hold = useRef<{ t: number; r: number }>({ t: 0, r: 0 });
  const stop = () => { clearTimeout(hold.current.t); clearInterval(hold.current.r); };
  const press = (dir: number) => {
    let v = clamp(Math.round(value) + dir, min, max);
    onChange(v);
    hold.current.t = window.setTimeout(() => { hold.current.r = window.setInterval(() => { v = clamp(v + dir, min, max); onChange(v); }, 70); }, 380);
  };
  useEffect(() => stop, []);
  const stepBtn = (dir: number, d: string, name: string) => (
    <button type="button" className={styles.step} aria-label={`${name} ${label.toLowerCase()}`}
      onPointerDown={() => press(dir)} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onChange(clamp(Math.round(value) + dir, min, max)); } }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
    </button>
  );

  return (
    <div className={styles.dial}>
      <div className={styles.dialHead}>
        <span id={`${id}-l`}>{label}</span>
        <output className={styles.readout} aria-hidden="true">{show}</output>
      </div>
      <div className={styles.dialRow}>
        {stepBtn(-1, "M6 12h12", "Less")}
        <div ref={box} className={styles.bend} role="slider" tabIndex={0}
          aria-labelledby={`${id}-l`} aria-valuemin={min} aria-valuemax={max} aria-valuenow={Math.round(value)} aria-valuetext={valueText}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}
          onPointerEnter={() => { s.current.hover = true; lift(); }} onPointerLeave={() => { s.current.hover = false; lift(); }}
          onFocus={() => { s.current.hover = true; lift(); }} onBlur={() => { s.current.hover = false; lift(); }}>
          <span ref={halo} className={styles.halo} aria-hidden="true" />
          <svg ref={svg} className={styles.bendSvg} width={w} height="100" aria-hidden="true">
            {w > 0 && ticks.map((tk) => {
              const x = PAD + ((tk.at - min) / span) * (w - 2 * PAD);
              return (
                <g key={tk.at} data-x={x.toFixed(1)} data-major={tk.major || undefined}>
                  <line x1={x} x2={x} y1={LINE - 5} y2={LINE - (tk.major ? 13 : 9)} />
                  {tk.label && <text x={x} y={LINE - 20} textAnchor="middle">{tk.label}</text>}
                </g>
              );
            })}
            <path ref={path} className={styles.bendLine} d={`M0 ${LINE} L${w} ${LINE}`} />
          </svg>
          <span ref={knob} className={styles.knob} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M10 8l-4 4 4 4M14 8l4 4-4 4" /></svg></span>
        </div>
        {stepBtn(1, "M6 12h12M12 6v12", "More")}
      </div>
    </div>
  );
}

/* ---- Gauge geometry: a half circle from BMI 15 (left) to 35 (right) ---------------------------- */
const CX = 170, CY = 170, R = 140;
const pt = (bmi: number, r = R) => {
  const a = Math.PI * (1 - (bmi - BMI_MIN) / (BMI_MAX - BMI_MIN));
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)] as const;
};
const arc = (from: number, to: number) => {
  const [x1, y1] = pt(from + 0.25), [x2, y2] = pt(to - 0.25);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

export function BodyCheck() {
  const [kg, setKg] = useState(82);
  const [cm, setCm] = useState(173);
  const [unit, setUnit] = useState<"ft" | "cm">("ft");

  const r = useMemo(() => {
    const W = Math.round(kg), m = cm / 100, m2 = m * m;
    const bmi = W / m2;
    const band = bmi < 18 ? 0 : bmi < 23 ? 1 : bmi < 25 ? 2 : 3;
    const global = bmi < 18.5 ? 0 : bmi < 25 ? 1 : bmi < 30 ? 2 : 3;
    const lo = Math.ceil(18 * m2), hi = Math.floor(22.9 * m2);
    // First goal: the capped share of body weight, never below the middle of the healthy range.
    const lose = Math.floor(Math.min(W - C.goalBmi * m2, C.capShare * W));
    return { W, bmi, band, global, lo, hi, lose };
  }, [kg, cm]);

  const [f, i] = ftin(cm);
  const needle = ((clamp(r.bmi, BMI_MIN, BMI_MAX) - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 180 - 90;
  const over = r.W - r.hi, under = r.lo - r.W;

  return (
    <section id="read-your-body" className={styles.section} aria-labelledby="body-title">
      <Field tone="mist" />
      <div className="container">
        <div className={styles.head}>
          <h2 id="body-title" className={`heading ${styles.title}`} data-reveal>{C.title.before} <em>{C.title.em}</em></h2>
          <p className={`lead ${styles.lead}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{C.intro}</p>
        </div>

        <div className={styles.panel}>
          {/* ---- Your numbers ---- */}
          <div className={`grain ${styles.glass}`} data-reveal="soft">
            <div className={styles.unitRow}>
              <span>Height in</span>
              <span className={styles.seg} role="group" aria-label="Height unit">
                <span className={styles.segThumb} data-at={unit} aria-hidden="true" />
                <button type="button" aria-pressed={unit === "ft"} onClick={() => setUnit("ft")}>Feet</button>
                <button type="button" aria-pressed={unit === "cm"} onClick={() => setUnit("cm")}>Cm</button>
              </span>
            </div>
            <Bend id="bc-w" label="Weight" value={kg} min={40} max={150} onChange={setKg}
              show={<>{Math.round(kg)}<small>kg</small></>} valueText={`${Math.round(kg)} kilograms`}
              ticks={Array.from({ length: 56 }, (_, k) => 40 + k * 2).map((v) => ({ at: v, major: v % 10 === 0, label: v % 20 === 0 ? String(v) : undefined }))} />
            <Bend id="bc-h" label="Height" value={cm} min={142} max={203} onChange={setCm}
              show={unit === "ft" ? <>{f}′{i}″</> : <>{Math.round(cm)}<small>cm</small></>}
              valueText={unit === "ft" ? `${f} feet ${i} inches` : `${Math.round(cm)} centimetres`}
              ticks={unit === "ft"
                ? Array.from({ length: 24 }, (_, k) => 56 + k).filter((inch) => inch * 2.54 >= 142 && inch * 2.54 <= 203)
                    .map((inch) => ({ at: inch * 2.54, major: inch % 4 === 0, label: inch % 4 === 0 ? `${Math.floor(inch / 12)}′${inch % 12}″` : undefined }))
                : Array.from({ length: 31 }, (_, k) => 142 + k * 2).filter((v) => v <= 203)
                    .map((v) => ({ at: v, major: v % 10 === 0, label: v % 10 === 0 ? String(v) : undefined }))} />

            {/* Now, a first goal, and between them a round seal: the amount, ringed by how it's done. */}
            <div className={styles.pace} aria-live="polite">
              {r.lose >= 2 ? (
                <div className={styles.goal}>
                  <div className={styles.fromTo}>
                    <p><small>Now</small><b>{r.W}<span>kg</span></b></p>
                    {/* the site's round arrow, on a short line */}
                    <span className={styles.drop} aria-hidden="true">
                      <i />
                      <b><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" /></svg></b>
                    </span>
                    <p data-to><small>First goal</small><b>{r.W - r.lose}<span>kg</span></b></p>
                  </div>
                  <span className={styles.seal} role="img" aria-label={`About ${r.lose} kilograms to lose, ${C.sealText.toLowerCase()}`}>
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                      <defs><path id="bc-seal" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1 -94 0" /></defs>
                      <circle cx="60" cy="60" r="58" className={styles.sealRim} />
                      <circle cx="60" cy="60" r="36" className={styles.sealFace} />
                      <text><textPath href="#bc-seal" textLength="290">{C.sealText} ·</textPath></text>
                    </svg>
                    <b><em>−{r.lose}</em><small>kg</small></b>
                  </span>
                </div>
              ) : (
                <div className={styles.paceOk}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  <p><b>{C.inRange.title}</b>{C.inRange.text}</p>
                </div>
              )}
            </div>
          </div>

          {/* ---- The gauge ---- */}
          <div className={`grain ${styles.gauge}`} data-surface="dark" data-reveal="soft" style={{ "--i": 1 } as React.CSSProperties}>
            <span className={styles.gaugeGlow} data-band={r.band} aria-hidden="true" />
            <svg className={styles.dialSvg} viewBox="0 0 340 196" aria-hidden="true">
              {C.bands.map((b, k) => (
                <path key={b.label} className={styles.arc} d={arc(b.from, b.to)} stroke={b.tone} data-on={k === r.band || undefined}
                  style={{ "--c": b.tone } as React.CSSProperties} />
              ))}
              {[18, 23, 25].map((v) => { const [x, y] = pt(v, R + 20); return <text key={v} className={styles.lbl} x={x} y={y + 4} textAnchor="middle">{v}</text>; })}
              <text className={styles.lbl} x={CX - R} y={192} textAnchor="middle">15</text>
              <text className={styles.lbl} x={CX + R} y={192} textAnchor="middle">35</text>
              <g className={styles.needle2} style={{ transform: `rotate(${needle}deg)` }}>
                <line x1={CX} y1={CY} x2={CX} y2={CY - R + 20} />
                <circle cx={CX} cy={CY - R + 20} r="5.5" />
              </g>
              <circle className={styles.hub} cx={CX} cy={CY} r="9" />
            </svg>
            <p className={styles.num}>{r.bmi.toFixed(1)}</p>
            <p className={styles.status} style={{ "--dot": C.bands[r.band].tone } as React.CSSProperties}><i />{C.status[r.band]}</p>

            {/* The same number, read two ways (only when they differ). */}
            {r.band !== r.global && (
              <p className={styles.compare}>
                <span>Global chart <b>{C.globalStatus[r.global]}</b></span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                <span>Indian chart <b data-band={r.band}>{C.indianShort[r.band]}</b></span>
              </p>
            )}

            <p className={styles.range}>
              <span>Healthy for your height<small>{over > 0 ? `${over} kg above it` : under > 0 ? `${under} kg below it` : "You're inside it"}</small></span>
              <b>{r.lo}–{r.hi} kg</b>
            </p>

            <div className={styles.cta}>
              <p className={styles.ctaLine}>{C.cta.before} <em>{C.cta.em}</em></p>
              <BookButton program="weight-loss" priced>{site.cta.label}</BookButton>
              <PriceTag tone="light" />
            </div>
          </div>
        </div>
        <p className={styles.footnote}>{C.footnote}</p>
      </div>
    </section>
  );
}
