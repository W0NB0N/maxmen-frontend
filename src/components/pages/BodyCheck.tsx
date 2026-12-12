"use client";
// Read your body, honestly. Two dials (weight, height) and two pictures:
//  1. Where you sit on the Indian BMI scale, with the global label beside it, so the difference is
//     seen rather than explained.
//  2. A safe-pace estimate drawn as a line: your weight month by month at 0.5 kg a week, down to the
//     smaller of (the top of your healthy range, 10% of your weight). No claim in the healthy range.
// Nothing leaves the screen: all of it is arithmetic in this component.
import { useMemo, useState } from "react";
import { Field } from "@/components/atmosphere/Field";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { site } from "@/content/site";
import { bodyCheck as C } from "@/content/weight-loss";
import styles from "./BodyCheck.module.css";

const W_MIN = 40, W_MAX = 160, H_MIN = 140, H_MAX = 210;
const BMI_MIN = 15, BMI_MAX = 35;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const feet = (cm: number) => { const inch = Math.round(cm / 2.54); return `${Math.floor(inch / 12)}′${inch % 12}″`; };

function Dial({ label, value, unit, min, max, step, onChange, show, ticks }: {
  label: string; value: number; unit?: string; min: number; max: number; step: number;
  onChange: (v: number) => void; show: string; ticks: { at: number; text: string }[];
}) {
  const p = (value - min) / (max - min);
  return (
    <div className={styles.dial}>
      <div className={styles.dialHead}>
        <label htmlFor={`d-${label}`}>{label}</label>
        <output htmlFor={`d-${label}`} className={styles.readout}>{show}{unit && <small>{unit}</small>}</output>
      </div>
      <div className={styles.dialRow}>
        <button type="button" className={styles.step} aria-label={`Less ${label.toLowerCase()}`} onClick={() => onChange(clamp(value - step, min, max))}>−</button>
        <div className={styles.track} style={{ "--p": p } as React.CSSProperties}>
          <span className={styles.fill} aria-hidden="true" />
          {ticks.map((t) => (
            <span key={t.text} className={styles.tick} style={{ left: `${((t.at - min) / (max - min)) * 100}%` }} aria-hidden="true">{t.text}</span>
          ))}
          <input id={`d-${label}`} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
        </div>
        <button type="button" className={styles.step} aria-label={`More ${label.toLowerCase()}`} onClick={() => onChange(clamp(value + step, min, max))}>+</button>
      </div>
    </div>
  );
}

export function BodyCheck() {
  const [kg, setKg] = useState(82);
  const [cm, setCm] = useState(173);
  const [unit, setUnit] = useState<"ft" | "cm">("ft");

  const r = useMemo(() => {
    const m = cm / 100, m2 = m * m;
    const bmi = kg / m2;
    const band = bmi < 18 ? 0 : bmi < 23 ? 1 : bmi < 25 ? 2 : 3;
    const global = bmi < 18.5 ? 0 : bmi < 25 ? 1 : bmi < 30 ? 2 : 3;
    const lo = Math.ceil(18 * m2), hi = Math.floor(22.9 * m2);
    const lose = Math.round(Math.min(kg - 22.9 * m2, kg * C.capShare));
    const months = lose >= 1 ? Math.ceil(lose / C.pace / 4.33) : 0;
    const path = Array.from({ length: months + 1 }, (_, i) => kg - Math.min(lose, C.pace * 4.33 * i));
    return { bmi, band, global, lo, hi, lose, months, path };
  }, [kg, cm]);

  // The line chart: weight by month, the healthy range shaded under it.
  const chart = useMemo(() => {
    const W = 320, H = 150, P = 16;
    const top = kg + 2, bottom = Math.min(r.hi - 4, kg - Math.max(r.lose, 4) - 4);
    const y = (v: number) => P + ((top - v) / (top - bottom)) * (H - 2 * P);
    const n = Math.max(1, r.path.length - 1);
    const pts = r.path.map((v, i) => [P + (i / n) * (W - 2 * P), y(v)] as const);
    const d = pts.map(([x, yy], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${yy.toFixed(1)}`).join(" ");
    return { W, H, P, pts, d, healthyY: clamp(y(r.hi), 0, H), lastY: pts[pts.length - 1][1] };
  }, [kg, r]);

  const markerAt = clamp((r.bmi - BMI_MIN) / (BMI_MAX - BMI_MIN), 0, 1);
  const healthy = r.lose < 1;

  return (
    <section id="read-your-body" className={styles.section} aria-labelledby="body-title">
      <Field tone="mist" />
      <div className="container">
        <div className={styles.head}>
          <h2 id="body-title" className={`heading ${styles.title}`} data-reveal>{C.title.before} <em>{C.title.em}</em></h2>
          <p className={`lead ${styles.lead}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{C.intro}</p>
        </div>

        <div className={styles.grid} data-reveal="soft">
          {/* ---- Your numbers ---- */}
          <div className={`grain ${styles.card}`}>
            <div className={styles.unitRow}>
              <span>Height in</span>
              <span className={styles.seg} role="group" aria-label="Height unit">
                <span className={styles.segThumb} data-at={unit} aria-hidden="true" />
                <button type="button" aria-pressed={unit === "ft"} onClick={() => setUnit("ft")}>Feet</button>
                <button type="button" aria-pressed={unit === "cm"} onClick={() => setUnit("cm")}>Cm</button>
              </span>
            </div>
            <Dial label="Weight" value={kg} unit="kg" min={W_MIN} max={W_MAX} step={1} onChange={setKg} show={String(kg)}
              ticks={[60, 80, 100, 120, 140].map((v) => ({ at: v, text: String(v) }))} />
            <Dial label="Height" value={cm} min={H_MIN} max={H_MAX} step={unit === "ft" ? 2.54 : 1} onChange={(v) => setCm(Math.round(v * 10) / 10)}
              show={unit === "ft" ? feet(cm) : `${Math.round(cm)}`} unit={unit === "cm" ? "cm" : undefined}
              ticks={(unit === "ft" ? [152.4, 167.6, 182.9, 198.1] : [150, 170, 190]).map((v) => ({ at: v, text: unit === "ft" ? feet(v) : String(v) }))} />

            {/* The scale: where you sit, Indian bands. */}
            <div className={styles.scale}>
              <div className={styles.scaleHead}>
                <span>Your BMI</span>
                <b className={styles.bmi}>{r.bmi.toFixed(1)}</b>
              </div>
              <div className={styles.bands} aria-hidden="true">
                {C.bands.map((b) => (
                  <span key={b.label} style={{ flex: b.to - b.from, "--c": b.tone } as React.CSSProperties} data-on={C.bands.indexOf(b) === r.band || undefined}>
                    <small>{b.label}</small>
                  </span>
                ))}
                <i className={styles.marker} style={{ left: `${markerAt * 100}%` }} />
              </div>
              <div className={styles.scaleNums} aria-hidden="true">
                {[18, 23, 25].map((v) => <span key={v} style={{ left: `${((v - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 100}%` }}>{v}</span>)}
              </div>
              {/* The same number, read two ways. */}
              <div className={styles.compare}>
                <span><small>Global chart</small><b data-band={r.global}>{C.globalStatus[r.global]}</b></span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                <span><small>Indian chart</small><b data-band={r.band} data-differs={r.band !== r.global || undefined}>{C.status[r.band]}</b></span>
              </div>
              <p className={styles.range}>Healthy range for your height: <b>{r.lo} to {r.hi} kg</b></p>
            </div>
          </div>

          {/* ---- A safe pace ---- */}
          <div className={`grain ${styles.dark}`} data-surface="dark">
            <span className={styles.orb} aria-hidden="true" />
            <p className={styles.kicker}>What a safe pace could look like</p>
            {healthy ? (
              <div className={styles.big}>
                <p className={styles.bigNum}>0<small>kg</small></p>
                <p className={styles.bigText}>You&apos;re in or near the healthy range for your height. Your plan can focus on strength, energy and staying here.</p>
              </div>
            ) : (
              <div className={styles.big}>
                <p className={styles.bigNum}><span className={styles.minus}>−</span>{r.lose}<small>kg</small></p>
                <p className={styles.bigText}>in about <b>{r.months} {r.months === 1 ? "month" : "months"}</b>, from {kg} to {kg - r.lose} kg.</p>
              </div>
            )}

            <svg className={styles.chart} viewBox={`0 0 ${chart.W} ${chart.H + 22}`} role="img"
              aria-label={healthy ? "Weight stays steady." : `Weight goes from ${kg} kg to ${kg - r.lose} kg over ${r.months} months.`}>
              <rect className={styles.healthyBand} x="0" y={chart.healthyY} width={chart.W} height={Math.max(0, chart.H - chart.healthyY)} rx="10" />
              <text className={styles.healthyText} x={chart.W - 10} y={Math.min(chart.H - 8, chart.healthyY + 16)} textAnchor="end">Healthy range</text>
              {!healthy && <path className={styles.area} d={`${chart.d} L ${chart.pts[chart.pts.length - 1][0]} ${chart.H} L ${chart.P} ${chart.H} Z`} />}
              <path key={`${kg}-${cm}`} className={styles.line} d={healthy ? `M${chart.P} ${chart.H / 2} L ${chart.W - chart.P} ${chart.H / 2}` : chart.d} pathLength={1} />
              {!healthy && chart.pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === chart.pts.length - 1 ? 5.5 : 3} className={i === chart.pts.length - 1 ? styles.end : styles.pt} />)}
              {!healthy && chart.pts.map(([x], i) => (i === 0 || i === chart.pts.length - 1 || chart.pts.length <= 7) && (
                <text key={`m${i}`} x={x} y={chart.H + 18} textAnchor={i === 0 ? "start" : i === chart.pts.length - 1 ? "end" : "middle"} className={styles.month}>{i === 0 ? "Now" : `M${i}`}</text>
              ))}
            </svg>

            <ul className={styles.pills} role="list">{C.pills.map((p) => <li key={p}>{p}</li>)}</ul>
            <details className={styles.how}>
              <summary>How this estimate is worked out</summary>
              <p>{C.how}</p>
            </details>
            <div className={styles.cta}>
              <BookButton program="weight-loss" priced>{site.cta.label}</BookButton>
              <PriceTag tone="light" desktopOnly />
            </div>
          </div>
        </div>
        <p className={styles.footnote}>{C.footnote}</p>
      </div>
    </section>
  );
}
