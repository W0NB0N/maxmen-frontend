import { faq as homeFaq, site } from "@/content/site";
import { BookButton } from "@/components/booking/BookButton";
import { Field } from "@/components/atmosphere/Field";
import { Glyph } from "@/components/atmosphere/Glyph";
import styles from "./Faq.module.css";
import { PriceTag } from "@/components/ui/PriceTag";

// Section 10 · Questions men actually ask. Native <details> (works without JS, keyboard and screen
// reader friendly). Answers open and close smoothly in CSS where the browser can animate to auto
// height (::details-content + interpolate-size); elsewhere they simply open. On desktop a frosted
// glass booking card sits over its own light, beside the answers.
export type FaqData = {
  title: { before: string; em: string };
  items: readonly { q: string; a: string }[];
  card: { kicker: string; title: string; detail: string; points: readonly string[] };
};

export function Faq({ data: faq = homeFaq }: { data?: FaqData }) {
  const { card } = faq;
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <Field tone="slate" className={styles.field} />
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
          <h2 id="faq-title" className={`heading ${styles.title}`} data-reveal>
            {faq.title.before} <em>{faq.title.em}</em>
          </h2>
          <div className={styles.cardWrap} data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <span className={`${styles.light} ${styles.lightA}`} aria-hidden="true" />
            <span className={`${styles.light} ${styles.lightB}`} aria-hidden="true" />
            <aside className={`grain ${styles.card}`} aria-labelledby="faq-card-title" data-surface="dark">
              <div className={styles.cardHead}>
                <Glyph name="chat" tone="night" size={44} />
                <p className={styles.kicker}>{card.kicker}</p>
              </div>
              <h3 id="faq-card-title" className={styles.cardTitle}>{card.title}</h3>
              <div className={styles.priceRow}>
                <PriceTag tone="light" className={styles.priceTag} desktopOnly />
                <p className={styles.detail}>{card.detail}</p>
              </div>
              <ul className={styles.points} role="list">
                {card.points.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 10.5l3 3 6-7" /></svg>
                    {p}
                  </li>
                ))}
              </ul>
              <BookButton block size="lg" priced>{site.cta.label}</BookButton>
            </aside>
          </div>
        </div>

        <div className={styles.list}>
          {faq.items.map((f, i) => (
            <details key={f.q} className={styles.item} name="faq" open={i === 0}>
              <summary>
                <span className={styles.q}>{f.q}</span>
                <span className={styles.plus} aria-hidden="true"><i /><i /></span>
              </summary>
              <div className={styles.a}><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
