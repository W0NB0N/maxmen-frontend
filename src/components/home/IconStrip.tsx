"use client";
// The method in one sentence, set large on Bone. When the line comes into view, three illustrated
// glyph tiles (orb of light, frosted plane, hairline drawing) open inside it one after another,
// pushing the words apart: the method makes room. One-shot.
// Atmosphere: a mist band rises over the bottom of the dark hero (the fog continuing), a Bone light
// field sits behind the sentence, and dusk falls at the bottom edge into the 2 a.m. scene.
// Under reduced motion (or without JS) the tiles are simply there.
import { useEffect, useRef, useState } from "react";
import { strip } from "@/content/site";
import { Field } from "@/components/atmosphere/Field";
import { Glyph, type GlyphName, type GlyphTone } from "@/components/atmosphere/Glyph";
import { ScrollTrigger } from "@/lib/gsap";
import styles from "./IconStrip.module.css";

// The sentence moves from fog to warmth: finding (clear Lume), the knot (cool mist), the way
// forward (dawn).
const TONE: Record<string, GlyphTone> = { find: "lume", knot: "mist", forward: "dawn" };

export function IconStrip() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Closed state is CSS-gated on html.motion (set before first paint), so nothing flashes.
    if (!document.documentElement.classList.contains("motion")) { setOpen(true); return; }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOpen(true);
        io.disconnect();
        // Opening the tiles re-wraps the line and changes the page height: re-measure scroll scenes.
        window.setTimeout(() => ScrollTrigger.refresh(), 1400);
      },
      { rootMargin: "0px 0px -28% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let n = 0;
  return (
    <section className={styles.band} aria-label="How maxmen works, in one line">
      <Field tone="bone" />
      <span className={styles.mist} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <p
          ref={ref}
          className={styles.line}
          data-open={open || undefined}
          data-in={open || undefined}
        >
          {strip.parts.map((part, i) =>
            "text" in part ? (
              <span key={i}>{part.text}</span>
            ) : (
              <span key={i} className={styles.slot} style={{ "--n": n++ } as React.CSSProperties} aria-hidden="true">
                <Glyph name={part.icon as GlyphName} tone={TONE[part.icon] ?? "lume"} size={64} className={styles.tile} />
              </span>
            ),
          )}
        </p>
      </div>
      <span className={styles.dusk} aria-hidden="true" />
    </section>
  );
}
