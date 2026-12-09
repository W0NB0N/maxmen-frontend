"use client";
// The method in one sentence, set large on Bone. When the line comes into view, three illustrated
// glyph tiles (orb of light, frosted plane, hairline drawing) open inside it one after another,
// pushing the words apart: the method makes room. One-shot.
// Atmosphere: a Bone light field sits behind the sentence; the line holds mid-screen while an arch of
// night rises over it into the 2 a.m. scene.
// Under reduced motion (or without JS) the tiles are simply there.
import { useEffect, useRef, useState } from "react";
import { strip } from "@/content/site";
import { Field } from "@/components/atmosphere/Field";
import { Glyph, type GlyphName, type GlyphTone } from "@/components/atmosphere/Glyph";
import { ScrollTrigger } from "@/lib/gsap";
import { Arch } from "@/components/atmosphere/Arch";
import styles from "./IconStrip.module.css";

// The sentence moves from cool to warm: finding (teal), what holds you back (slate), the way
// forward (amber). Tiles are deep gradients with a white pictogram (see IconStrip.module.css).
const TONE: Record<string, GlyphTone> = { search: "lume", anchor: "mist", route: "dawn" };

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
      <div className={`container ${styles.inner}`}>
        <p
          ref={ref}
          className={styles.line}
          data-open={open || undefined}
          data-in={open || undefined}
        >
          {/* Each icon is glued to the word before it (no line ever starts with an icon). */}
          {strip.parts.map((part, i) => {
            if (!("text" in part)) return null;
            const next = strip.parts[i + 1];
            if (!next || !("icon" in next)) return <span key={i}>{part.text}</span>;
            const cut = part.text.lastIndexOf(" ");
            const head = cut >= 0 ? part.text.slice(0, cut + 1) : "";
            const tail = cut >= 0 ? part.text.slice(cut + 1) : part.text;
            const last = i + 1 === strip.parts.length - 2;
            return (
              <span key={i}>
                {head}
                <span className={styles.glue}>
                  {tail}
                  <span className={styles.slot} data-last={last || undefined} style={{ "--n": n++ } as React.CSSProperties} aria-hidden="true">
                    <Glyph name={next.icon as GlyphName} tone={TONE[next.icon] ?? "lume"} size={64} className={styles.tile} />
                  </span>
                </span>
                {last ? "" : " "}
              </span>
            );
          })}
        </p>
      </div>
      {/* The line holds while the arch rises over it into the 2 a.m. scene. */}
      <Arch to="dark" />
    </section>
  );
}
