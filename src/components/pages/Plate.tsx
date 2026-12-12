// Fix your diet, not your life. The home-cooked plate in a rounded photo panel with three frosted
// tags over it; the promise and four ticks beside it, then the booking button.
import { FogImage } from "@/components/atmosphere/FogImage";
import { Field } from "@/components/atmosphere/Field";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { site } from "@/content/site";
import { plate } from "@/content/weight-loss";
import styles from "./Plate.module.css";

export function Plate() {
  const { image } = plate;
  return (
    <section id="food" className={styles.section} aria-labelledby="plate-title">
      <Field tone="bone" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.photo} data-surface="dark" data-reveal="soft">
          <FogImage src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 960px) 50vw, 100vw" position="50% 50%" fog="edges" parallax={0.08} />
          <ul className={styles.tags} role="list">
            {plate.tags.map((t, i) => <li key={t} data-reveal style={{ "--i": i + 2 } as React.CSSProperties}>{t}</li>)}
          </ul>
        </div>
        <div className={styles.copy}>
          <h2 id="plate-title" className={`heading ${styles.title}`} data-reveal>{plate.title.before} <em>{plate.title.em}</em></h2>
          <p className={`lead ${styles.text}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{plate.text}</p>
          <ul className={styles.points} role="list">
            {plate.points.map((p, i) => (
              <li key={p} data-reveal style={{ "--i": i + 2 } as React.CSSProperties}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 10.5l3 3 6-7" /></svg>{p}
              </li>
            ))}
          </ul>
          <div className={styles.cta} data-reveal="soft" style={{ "--i": 6 } as React.CSSProperties}>
            <BookButton program="weight-loss" priced>{site.cta.label}</BookButton>
            <PriceTag desktopOnly />
          </div>
        </div>
      </div>
    </section>
  );
}
