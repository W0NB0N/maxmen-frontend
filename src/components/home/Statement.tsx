"use client";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { site, statement } from "@/content/site";
import { statementCopy } from "@/content/sections-a";
import { FogImage } from "@/components/atmosphere/FogImage";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { gsap } from "@/lib/gsap";
import styles from "./Statement.module.css";

// Section 7 · Strength isn't a body type. It's a habit. Conversion point 2.
// Full-bleed sunrise photograph in mist. The man stays sharp; a band of fog gathers where the type
// sits (right on desktop, bottom on phones), under a scrim that keeps the Bone type at AA. The image
// breathes in as it scrolls (a slow settle on our own wrapper) and drifts by parallax (FogImage).
// The three steps are frosted pills that clear in one by one; the booking button and price follow.
// The photograph sits in a rounded panel inset from the page edges; parallax moves only the photo
// inside it, the type and steps scroll with the panel.
export function Statement({ steps }: { steps?: readonly string[] }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(`.${styles.breathe}`, { scale: 1.08 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: root });

  const { image } = statement;
  // Two lines: the first sentence, then the rest leading into the accent word.
  const m = statement.title.before.match(/^(.*?[.!?])\s+(.*)$/);
  const [first, rest] = m ? [m[1], m[2]] : ["", statement.title.before];
  return (
    <section ref={root} id="statement" className={styles.section} aria-labelledby="statement-title">
      <div className={styles.frame} data-surface="dark">
      <div className={styles.media}>
        <div className={styles.breathe}>
          <FogImage
            src={image.src} alt={image.alt} width={image.width} height={image.height}
            sizes="100vw" position="28% 50%" fog="custom" parallax={0.14} className={styles.photo}
          />
        </div>
        <span className={styles.scrim} aria-hidden="true" />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="statement-title" className={`heading ${styles.title}`} data-lines>
            {first && <span data-line style={{ "--l": 0 } as React.CSSProperties}>{first}</span>}
            <span data-line style={{ "--l": 1 } as React.CSSProperties}>{rest} <em>{statement.title.em}</em></span>
          </h2>
          <ol className={styles.steps} role="list" aria-label={statementCopy.stepsLabel}>
            {(steps ?? statement.steps).map((s, i) => (
              <li key={s} className={styles.step} data-reveal style={{ "--i": i + 3, "--k": (steps ?? statement.steps).length - 1 - i } as React.CSSProperties}>
                <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className={styles.cta} data-reveal="soft" style={{ "--i": 7 } as React.CSSProperties}>
            <BookButton size="lg" priced>{site.cta.label}</BookButton>
            <PriceTag tone="light" desktopOnly />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
