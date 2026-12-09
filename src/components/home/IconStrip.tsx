// The method in one sentence, set large on Bone and centred in one screen; the way forward carries
// the accent. It holds there while the 2 a.m. scene rises over it (motion/Curtains). Plain type,
// no icons.
import { strip } from "@/content/site";
import { Field } from "@/components/atmosphere/Field";
import styles from "./IconStrip.module.css";

export function IconStrip() {
  const { before, em, after } = strip.line;
  return (
    <section className={styles.band} aria-label="How maxmen works, in one line">
      <Field tone="bone" />
      <div className={`container ${styles.inner}`}>
        <p className={styles.line} data-reveal>
          {before} <em>{em}</em>{after}
        </p>
      </div>
    </section>
  );
}
