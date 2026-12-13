"use client";
// A dark "insight" scene for the program pages, in the language of the homepage's 2 a.m. section:
// a night light field, grain, an arch of light where it rises over the section before, mist fades.
// Each area of the list owns one figure and a small chart. Scrolling walks through them (the stage
// is sticky and the list fills as you go); tapping an area jumps to it. The panels hand over with a
// soft blur and lift, and each chart draws itself when its panel arrives.
// Static first: without JS or with reduced motion every panel is shown, one under the other.
import { useEffect, useRef, useState } from "react";
import { Field } from "@/components/atmosphere/Field";
import { ArchEdge } from "@/components/atmosphere/ArchEdge";
import { ScrollTrigger } from "@/lib/gsap";
import type { Insight, Visual } from "@/content/insights";
import styles from "./InsightScene.module.css";

const Person = ({ lit, k }: { lit: boolean; k: number }) => (
  <svg viewBox="0 0 24 24" data-lit={lit || undefined} style={{ "--k": k } as React.CSSProperties}>
    <circle cx="12" cy="7" r="4.2" /><path d="M3.8 23c.6-6 4-9.4 8.2-9.4s7.6 3.4 8.2 9.4Z" />
  </svg>
);

// "*words*" in a claim are its crux.
const Claim = ({ text }: { text: string }) => (
  <>{text.split("*").map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s))}</>
);

// Lit people scattered through a crowd (rows of 10), so no column lines up: one in every of/lit,
// at a position that shifts from row to row.
const spreadLit = (k: number, of: number, lit: number) => {
  const every = Math.round(of / lit), row = Math.floor(k / 10);
  return k % every === (2 + row * 2) % every;
};

function Viz({ v }: { v: Visual }) {
  switch (v.kind) {
    case "timeline":
      return (
        <div className={styles.timeline}>
          <span className={styles.tlTrack}><i /></span>
          <span className={styles.tlNode} data-at="from"><b />{v.from}</span>
          <span className={styles.tlGap}>{v.gap}</span>
          <span className={styles.tlNode} data-at="to"><b />{v.to}</span>
        </div>
      );
    case "dots":
      return (
        <div className={styles.dots} role="img" aria-label={`${v.solid} to ${v.soft} in 100 men`}>
          {Array.from({ length: 100 }, (_, k) => (
            <span key={k} data-k={k < v.solid ? "solid" : k < v.soft ? "soft" : undefined} style={{ "--k": k } as React.CSSProperties} />
          ))}
          <small>Each dot is 1 in 100 men. Solid: the low estimate; faint: the high one.</small>
        </div>
      );
    case "bars":
      return (
        <div className={styles.bars}>
          {v.rows.map((r, i) => (
            <span key={r.label} className={styles.barRow} data-last={i === v.rows.length - 1 || undefined}>
              <span className={styles.barLabel}>{r.label}</span>
              <span className={styles.barTrack}><i style={{ "--w": r.value, "--k": i } as React.CSSProperties} /></span>
              <b>{r.text}</b>
            </span>
          ))}
        </div>
      );
    case "people":
      return (
        <div className={styles.people} data-of={v.of} role="img" aria-label={`${v.lit} in ${v.of}`}>
          {Array.from({ length: v.of }, (_, k) => (
            <Person key={k} lit={v.spread ? spreadLit(k, v.of, v.lit) : k < v.lit} k={k} />
          ))}
        </div>
      );
    case "decline": {
      const [a, b] = v.years;
      const y = (n: number) => 20 + (100 - n) * 2.4; // 100 → 20, 62 → ~111
      return (
        <svg className={styles.chart} viewBox="0 0 320 150" role="img" aria-label={`Falls from age ${a} to age ${b}`}>
          <path className={styles.area} d={`M20 ${y(v.from)} C 120 ${y(v.from - 6)}, 200 ${y(v.to + 10)}, 300 ${y(v.to)} V 130 H 20 Z`} />
          <path className={styles.line} pathLength={1} d={`M20 ${y(v.from)} C 120 ${y(v.from - 6)}, 200 ${y(v.to + 10)}, 300 ${y(v.to)}`} />
          <circle className={styles.dot} cx="300" cy={y(v.to)} r="5" />
          <line className={styles.axis} x1="20" y1="130" x2="300" y2="130" />
          <text x="20" y="146">Age {a}</text>
          <text x="300" y="146" textAnchor="end">Age {b}</text>
        </svg>
      );
    }
    case "trend": {
      const max = Math.max(...v.points.map((p) => p.value));
      return (
        <div className={styles.columns}>
          {v.points.map((p, i) => (
            <span key={p.label} className={styles.col} data-last={i === v.points.length - 1 || undefined}>
              <b>{p.value}%</b>
              <span className={styles.colTrack}><i style={{ "--h": p.value / max, "--k": i } as React.CSSProperties} /></span>
              <small>{p.label}</small>
            </span>
          ))}
        </div>
      );
    }
    case "grids": {
      // One square of 100 per survey: the share lit, the last in amber.
      return (
        <div className={styles.grids}>
          {v.points.map((p, i) => {
            const last = i === v.points.length - 1;
            const lit = Math.round(p.value);
            return (
              <figure key={p.label} className={styles.gridItem} data-last={last || undefined} style={{ "--g": i } as React.CSSProperties}>
                <span className={styles.gridDots} role="img" aria-label={`${p.value}% in ${p.label}`}>
                  {Array.from({ length: 100 }, (_, k) => <i key={k} data-lit={k < lit || undefined} style={{ "--k": k } as React.CSSProperties} />)}
                </span>
                <figcaption><b>{p.value}%</b><small>{p.label}</small></figcaption>
              </figure>
            );
          })}
        </div>
      );
    }
    case "rings":
      return (
        <div className={styles.rings}>
          {v.items.map((it, i) => (
            <div key={it.label} className={styles.ring} data-last={i === v.items.length - 1 || undefined} style={{ "--k": i } as React.CSSProperties}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="50" />
                <circle cx="60" cy="60" r="50" pathLength={100} className={styles.ringOn} style={{ "--v": it.value } as React.CSSProperties} />
              </svg>
              <span><b>{it.value}%</b><small>{it.label}</small></span>
            </div>
          ))}
        </div>
      );
    case "ring":
      return (
        <div className={styles.ring}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="50" />
            <circle cx="60" cy="60" r="50" pathLength={100} className={styles.ringOn} style={{ "--v": v.value } as React.CSSProperties} />
          </svg>
          <span><b>{v.value}%</b><small>{v.label}</small></span>
        </div>
      );
  }
}

export function InsightScene({ data, id }: { data: Insight; id?: string }) {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);
  const n = data.beats.length;

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
  }, []);

  useEffect(() => {
    if (!live) return;
    const el = root.current!;
    const fills = Array.from(el.querySelectorAll<HTMLElement>("[data-fill]"));
    const st = ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom bottom",
      onUpdate: (self) => {
        const at = self.progress * n;
        setActive(Math.min(n - 1, Math.floor(at)));
        fills.forEach((f, i) => { f.style.scale = `${Math.min(1, Math.max(0, at - i)).toFixed(3)} 1`; });
      },
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => { st.kill(); fills.forEach((f) => { f.style.scale = ""; }); };
  }, [live, n]);

  const go = (i: number) => {
    const el = root.current;
    if (!el || !live) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const run = el.offsetHeight - innerHeight;
    scrollTo({ top: top + run * ((i + 0.5) / n), behavior: "smooth" });
  };

  return (
    <section ref={root} id={id} className={styles.section} data-theme="night" data-live={live || undefined} data-curtain
      style={{ "--n": n } as React.CSSProperties} aria-labelledby={`${id}-title`}>
      <ArchEdge to="dark" />
      <div className={styles.stage}>
        <Field tone="night" />
        <span className={styles.glow} data-tone={active % 3} aria-hidden="true" />
        <span className={styles.topfade} aria-hidden="true" />
        <span className={styles.bottomfade} aria-hidden="true" />

        <div className={`container ${styles.grid}`}>
          <div className={styles.side}>
            <h2 id={`${id}-title`} className={`heading ${styles.title}`} data-reveal>
              {data.title.before} <em>{data.title.em}</em>
            </h2>
            <p className={styles.intro} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{data.intro}</p>
            <ol className={styles.tabs} role="list" aria-label={data.hint}>
              {data.beats.map((b, i) => (
                <li key={b.name}>
                  <button type="button" className={styles.tab} data-active={(live && i === active) || undefined}
                    data-done={(live && i < active) || undefined} onClick={() => go(i)} tabIndex={live ? 0 : -1}>
                    <span className={styles.tabN}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.tabName}>{b.name}</span>
                    <span className={styles.tabRail} aria-hidden="true"><i data-fill /></span>
                  </button>
                </li>
              ))}
            </ol>
            <p className={styles.footnote}>{data.footnote}</p>
          </div>

          <div className={styles.panels}>
            {data.beats.map((b, i) => (
              <article key={b.name} className={styles.panel} data-on={!live || i === active || undefined}
                data-before={(live && i < active) || undefined} aria-hidden={live && i !== active ? true : undefined}>
                <p className={styles.kicker}><span>{String(i + 1).padStart(2, "0")}</span>{b.name}</p>
                <p className={styles.value}>{b.value}{b.unit && <span className={styles.unit}>{b.unit}</span>}</p>
                <p className={styles.claim}><Claim text={b.claim} /></p>
                <div className={styles.viz}><Viz v={b.visual} /></div>
                <p className={styles.line}>{b.line}</p>
                <p className={styles.source}>{b.source}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
