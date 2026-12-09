import type { Metadata } from "next";
import { Field } from "@/components/atmosphere/Field";
import { Btn } from "@/components/ui/Btn";
import { MARK_PATH } from "@/components/brand/paths";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// 404: the page has drifted into the fog. Night ground, a slow light field, the mark half-lost in mist.
export default function NotFound() {
  return (
    <section className={styles.page} data-theme="night" aria-labelledby="nf-title">
      <Field tone="night" />
      <div className={`container ${styles.inner}`}>
        <svg viewBox="0 0 172 148" className={styles.mark} aria-hidden="true" focusable="false"><path d={MARK_PATH} /></svg>
        <p className={styles.code}>404</p>
        <h1 id="nf-title" className={`heading ${styles.title}`} data-lines>
          <span data-line style={{ "--l": 0 } as React.CSSProperties}>This page has drifted</span>
          <span data-line style={{ "--l": 1 } as React.CSSProperties}>into the <em>fog.</em></span>
        </h1>
        <p className={styles.text} data-reveal style={{ "--i": 3 } as React.CSSProperties}>
          The link may be old, or the page may have moved. Everything you need is on the home page.
        </p>
        <div className={styles.actions} data-reveal style={{ "--i": 4 } as React.CSSProperties}>
          <Btn href="/" variant="lume" size="lg">Back to maxmen</Btn>
          <Btn href="/#faq" variant="ghostLight" chip={false}>Read the questions</Btn>
        </div>
      </div>
    </section>
  );
}
