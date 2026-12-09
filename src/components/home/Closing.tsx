"use client";
// Closing · golden hour. A large rounded panel on the dawn light field: Lume, peach and sage drifting
// toward the pointer, a low sun that rises behind the line as the panel scrolls into view, a band of
// morning mist across the horizon, and grain. The line clears in, then the one booking button with its
// price and the reassurance list. Reduced motion: the sun is already up, nothing moves.
import { useEffect, useRef } from "react";
import { closing, site } from "@/content/site";
import { Field } from "@/components/atmosphere/Field";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { gsap } from "@/lib/gsap";
import styles from "./Closing.module.css";

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path pathLength={1} d="M3.5 8.4l2.9 2.9 6.1-6.4" /></svg>
);

export function Closing() {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panel.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const tween = gsap.fromTo(el, { "--rise": 0 }, {
      "--rise": 1, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: true },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  const words = closing.title.before.split(" ");
  const cut = Math.ceil(words.length / 2); // "Make today the day" / "you feel like yourself."
  return (
    <section id="start" className={styles.section} aria-labelledby="closing-title">
      <div ref={panel} className={`grain ${styles.panel}`} data-pointer>
        <Field tone="dawn" />
        <div className={styles.sky} aria-hidden="true">
          <span className={styles.sun} />
          <span className={styles.mist} />
        </div>

        <div className={`container ${styles.inner}`}>
          <h2 id="closing-title" className={`heading ${styles.title}`} data-lines>
            <span data-line style={{ "--l": 0 } as React.CSSProperties}>{words.slice(0, cut).join(" ")}</span>
            <span data-line style={{ "--l": 1 } as React.CSSProperties}>{words.slice(cut).join(" ")} <em>{closing.title.em}</em></span>
          </h2>
          <p className={styles.sub} data-reveal style={{ "--i": 2 } as React.CSSProperties}>{closing.sub}</p>
          <div className={styles.cta} data-reveal style={{ "--i": 3 } as React.CSSProperties}>
            <BookButton size="lg">{site.cta.label}</BookButton>
            <PriceTag />
          </div>
          <ul className={styles.reassure} role="list" data-reveal="soft" style={{ "--i": 4 } as React.CSSProperties}>
            {site.cta.reassurance.map((r) => <li key={r}><Tick />{r}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
