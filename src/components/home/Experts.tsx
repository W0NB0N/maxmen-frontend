import Image from "next/image";
import { Glyph, type GlyphName } from "@/components/atmosphere/Glyph";
import { Field } from "@/components/atmosphere/Field";
import { experts } from "@/content/site";
import styles from "./Experts.module.css";

// Section 8 · The people on your side: the claim and its proof on the left, the three doctors
// beside it as plain glass cards with clear portraits (no rail, no arrows: there are only three).
const PROOF_GLYPH: GlyphName[] = ["seal", "doctor", "check"];
const ROW_GLYPH: GlyphName[] = ["form", "seal"];
const Seal = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 2.6l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.9 2.7.9 2.7-2.4 1.5-1 2.7-2.8-.2L12 21.4l-2.3-1.7-2.8.2-1-2.7-2.4-1.5.9-2.7-.9-2.7 2.4-1.5 1-2.7 2.8.2z" />
    <path d="m8.6 12.2 2.2 2.2 4.6-4.6" />
  </svg>
);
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
                  <div className={styles.photo}>
                    <Image src={d.photo} alt={`Portrait of ${d.name}, ${d.role}`} width={800} height={1000}
                      sizes="(max-width: 767px) 90vw, (max-width: 1023px) 32vw, 280px" style={{ objectPosition: "50% 30%" }} />
                  </div>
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
          </ul>
          <p className={styles.footnote}>{experts.footnote}</p>
        </div>
      </div>
    </section>
  );
}
