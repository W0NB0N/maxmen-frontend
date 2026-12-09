"use client";
import { CtaRow } from "@/components/ui/PriceTag";
import { FogImage } from "@/components/atmosphere/FogImage";
import { Glyph, type GlyphName } from "@/components/atmosphere/Glyph";
import { Field } from "@/components/atmosphere/Field";
import { useCallback, useEffect, useRef, useState } from "react";
import { experts, site } from "@/content/site";
import { BookButton } from "@/components/booking/BookButton";
import styles from "./Experts.module.css";

// Section 8 · The people on your side. After Ro's advisor rail: the claim and its proof on the left,
// a scrollable rail of doctors on the right with a progress bar and arrows.
// Fog lifting pass: a mist light field behind, glyph tiles for the seal and proof, portraits in mist
// (FogImage) that clear and lean in as the card lifts on hover or focus, round arrow buttons whose
// arrow travels out and a twin travels in.
const PROOF_GLYPH: GlyphName[] = ["seal", "doctor", "check"];
const ROW_GLYPH: GlyphName[] = ["form", "seal"];
const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">{back ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}</svg>
);

const Seal = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 2.6l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.9 2.7.9 2.7-2.4 1.5-1 2.7-2.8-.2L12 21.4l-2.3-1.7-2.8.2-1-2.7-2.4-1.5.9-2.7-.9-2.7 2.4-1.5 1-2.7 2.8.2z" />
    <path d="m8.6 12.2 2.2 2.2 4.6-4.6" />
  </svg>
);
export function Experts() {
  const rail = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ p: 0, start: true, end: false, ratio: 1 });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPos({ p: max > 0 ? el.scrollLeft / max : 0, start: el.scrollLeft < 4, end: el.scrollLeft > max - 4, ratio: el.clientWidth / el.scrollWidth });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 20), behavior: "smooth" });
  };

  return (
    <section id="experts" className={styles.section} aria-labelledby="experts-title">
      <Field tone="mist" className={styles.field} />
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
          <span data-reveal="soft" className={styles.seal}><Glyph name="seal" tone="lume" size={64} /></span>
          <h2 id="experts-title" className={`heading ${styles.title}`} data-reveal>
            {experts.title.before} <em>{experts.title.em}</em>
          </h2>
          <p className={styles.intro} data-reveal>{experts.intro}</p>
          <ul className={styles.proof} role="list" data-reveal="soft" style={{ "--i": 2 } as React.CSSProperties}>
            {experts.proof.map((p, i) => (
              <li key={p.title}>
                <Glyph name={PROOF_GLYPH[i] ?? "seal"} tone={i === 1 ? "mist" : "lume"} size={44} />
                <span><strong>{p.title}</strong><span>{p.text}</span></span>
              </li>
            ))}
          </ul>
          <CtaRow><BookButton>{site.cta.label}</BookButton></CtaRow>
        </div>

        <div className={styles.railWrap} data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <ul ref={rail} className={styles.rail} role="list" tabIndex={0} aria-label="Our doctors" onScroll={measure}>
            {experts.people.map((d, i) => (
              <li key={i} className={styles.card} data-fog-host data-glyph-host>
                <div className={styles.lift}>
                <FogImage src={d.photo} alt={`Portrait of ${d.name}, ${d.role}`} width={800} height={1000}
                  sizes="(max-width: 767px) 78vw, 300px" fog="bottom" position="50% 30%" className={styles.photo} />
                <h3 className={styles.name}>
                  {d.name}, {d.creds} <Seal className={styles.nameSeal} />
                </h3>
                <p className={styles.role}>{d.role}</p>
                <p className={styles.text}>{d.text}</p>
                <ul className={styles.rows} role="list">
                  {d.rows.map((r, k) => <li key={r}><Glyph name={ROW_GLYPH[k] ?? "seal"} tone="mist" size={32} />{r}</li>)}
                </ul>
                </div>
              </li>
            ))}
            <li className={`${styles.card} ${styles.teamCard}`} data-glyph-host>
              <div className={styles.lift}>
                <div className={styles.teamArt} aria-hidden="true">
                  <span className={styles.orbit} />
                  <Glyph name="chat" tone="petrol" size={72} className={styles.tA} />
                  <Glyph name="doctor" tone="lume" size={88} className={styles.tB} />
                  <Glyph name="leaf" tone="dawn" size={72} className={styles.tC} />
                  <span className={styles.teamTag}>One shared plan</span>
                </div>
                <h3 className={styles.name}>{experts.team.title}</h3>
                <p className={styles.role}>{experts.team.role}</p>
                <p className={styles.text}>{experts.team.text}</p>
                <ul className={styles.rows} role="list">
                  {experts.team.rows.map((r, k) => <li key={r}><Glyph name={ROW_GLYPH[k] ?? "seal"} tone="mist" size={32} />{r}</li>)}
                </ul>
              </div>
            </li>
          </ul>
          <div className={styles.controls}>
            <span className={styles.track} aria-hidden="true">
              <i style={{ translate: `${pos.p * 20}px 0` }} />
            </span>
            <button type="button" className={`${styles.arrow} ${styles.back}`} onClick={() => go(-1)} disabled={pos.start} aria-label="Previous doctor">
              <Arrow back /><Arrow back />
            </button>
            <button type="button" className={styles.arrow} onClick={() => go(1)} disabled={pos.end} aria-label="Next doctor">
              <Arrow /><Arrow />
            </button>
          </div>
          <p className={styles.footnote}>{experts.footnote}</p>
        </div>
      </div>
    </section>
  );
}
