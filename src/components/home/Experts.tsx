import Image from "next/image";
import { Glyph, type GlyphName } from "@/components/atmosphere/Glyph";
import { Field } from "@/components/atmosphere/Field";
import { experts } from "@/content/site";
import styles from "./Experts.module.css";

// Section 8 · The people on your side: the claim and its proof on the left, the three doctors
// beside it. Each doctor is a cut-out portrait standing in a dark petrol glass card (after the
// hims product cards): a warm light behind the head, a soft shadow behind the figure, a
// holographic "verified expert" seal top right and the name on a frosted panel along the bottom.
// Specialty, a line on what they do, qualifications, years and patients treated sit below the frame
// on the light card.
const PROOF_GLYPH: GlyphName[] = ["seal", "doctor", "check"];
const ROW_GLYPH: GlyphName[] = ["form", "calendar", "team"];

/** Holographic foil seal: the foil turns slowly; the ring of text and the check sit on top. */
function VerifiedSeal({ id }: { id: string }) {
  return (
    <span className={styles.holo} role="img" aria-label="Verified expert">
      <svg viewBox="0 0 64 64" className={styles.holoMark} aria-hidden="true">
        <defs>
          <path id={id} d="M32 32 m-23.5 0 a23.5 23.5 0 1 1 47 0 a23.5 23.5 0 1 1 -47 0" />
        </defs>
        <circle cx="32" cy="32" r="17" className={styles.holoInner} />
        <text className={styles.holoText}>
          <textPath href={`#${id}`} startOffset="0" textLength="146" lengthAdjust="spacing">
            VERIFIED EXPERT · VERIFIED EXPERT ·
          </textPath>
        </text>
        <path d="M24.8 32.4l4.6 4.6 9.8-9.8" className={styles.holoCheck} />
      </svg>
    </span>
  );
}

export function Experts() {
  return (
    <section id="experts" className={styles.section} aria-labelledby="experts-title">
      <Field tone="mist" className={styles.field} />
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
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
        </div>

        <div className={styles.people} data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <ul className={styles.cards} role="list" aria-label="Our doctors">
            {experts.people.slice(0, 3).map((d, i) => (
              <li key={i} className={styles.card} data-glyph-host>
                <div className={styles.lift}>
                  <div className={`grain ${styles.frame}`} data-surface="dark">
                    <i className={styles.glow} aria-hidden="true" />
                    <i className={styles.ground} aria-hidden="true" />
                    <Image className={styles.cutout} src={d.photo} alt={`Portrait of ${d.name}`} width={800} height={1200}
                      sizes="(max-width: 767px) 80vw, (max-width: 1023px) 30vw, 260px" />
                    <VerifiedSeal id={`verified-ring-${i}`} />
                    <div className={styles.panel}>
                      <h3 className={styles.name}>{d.name}</h3>
                    </div>
                  </div>
                  <p className={styles.role}>{d.specialty}</p>
                  <p className={styles.text}>{d.text}</p>
                  <ul className={styles.rows} role="list">
                    {[d.quals, `${d.years} years of experience`, `${d.patients} patients treated`].map((r, k) => (
                      <li key={r}><Glyph name={ROW_GLYPH[k]} tone="mist" size={32} />{r}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.footnote}>{experts.footnote}</p>
        </div>
      </div>
    </section>
  );
}
