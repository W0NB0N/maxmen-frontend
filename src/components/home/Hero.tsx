"use client";
// Section 1 · Hero. One golden-hour photograph in mist: the couple stays sharp, the side where the
// words sit dissolves into fog and grain. The line is set large in Instrument Serif; the booking
// button and price sit under it; a glass "consultation" card floats on the right (desktop).
// Entrance (after the preloader, or at once on repeat visits): the fog thins, the photo settles,
// the lines clear in. Pointer: the photo and the card drift apart a little (depth). Scrolling away:
// the photo sinks slower than the page and the fog closes back in over it.
// Frame: the photograph sits in a rounded panel inset under the nav (Bone shows around it). Parallax
// moves only the photo layer inside the frame; the type and the card scroll with the frame as usual.
import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import { hero, site } from "@/content/site";
import { fogSrc } from "@/components/atmosphere/FogImage";
import { Glyph } from "@/components/atmosphere/Glyph";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { MARK_PATH } from "@/components/brand/paths";
import { gsap } from "@/lib/gsap";
import styles from "./Hero.module.css";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const tween = gsap.to(el, {
      "--exit": 1, ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
    });
    // Parallax: the photo drifts down (about a third of the frame's height) while the frame leaves.
    const move = el.querySelector<HTMLElement>("[data-hero-move]");
    const par = move && !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? gsap.fromTo(move, { yPercent: -10 }, {
          yPercent: 12, ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        })
      : null;
    return () => {
      tween.scrollTrigger?.kill(); tween.kill();
      par?.scrollTrigger?.kill(); par?.kill();
    };
  }, []);

  const { image } = hero;
  // Art direction: the couple on wide screens; on phones a portrait of one man in golden light.
  // The photo is mood, not information (the headline carries the message), so its alt is empty.
  const phone = { src: "/photos/hero-sunlight.jpg", width: 1024, height: 1536, position: "50% 30%" };
  const { props: desk } = getImageProps({ src: image.desktop.src, width: image.desktop.width, height: image.desktop.height, alt: "", sizes: "100vw", quality: 80, priority: true });
  const { props: mob } = getImageProps({ src: phone.src, width: phone.width, height: phone.height, alt: "", sizes: "100vw", quality: 78 });
  return (
    <section ref={root} id="top" className={`${styles.hero} on-dark`} aria-labelledby="hero-title" data-pointer>
      <div className={styles.frame} data-surface="dark">
      <div className={styles.media}>
        <div className={styles.photo}>
          <div className={styles.move} data-hero-move>
            <picture>
              <source media="(max-width: 899px)" srcSet={mob.srcSet} sizes="100vw" />
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img {...desk} id="hero-img" className={styles.img} />
            </picture>
            <picture aria-hidden="true">
              <source media="(max-width: 899px)" srcSet={fogSrc(phone.src)} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fogSrc(image.desktop.src)} alt="" className={styles.fog} />
            </picture>
          </div>
          <span className={styles.grain} aria-hidden="true" />
        </div>
        <span className={styles.shade} aria-hidden="true" />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line} style={{ "--l": 0 } as React.CSSProperties}>{hero.title.before}</span>
            <span className={styles.line} style={{ "--l": 1 } as React.CSSProperties}><em>{hero.title.em}</em></span>
            <span className={styles.line} style={{ "--l": 2 } as React.CSSProperties}>{hero.title.after}</span>
          </h1>
          <p className={styles.sub}>Private, doctor-led care for men in India. Start with one unhurried, 30-minute conversation.</p>
          <div id="hero-cta" className={styles.cta}>
            <BookButton size="lg">{site.cta.label}</BookButton>
            <PriceTag tone="light" />
          </div>
        </div>

        <aside className={`glass-dark grain ${styles.card}`} aria-label="Your first consultation">
          <div className={styles.cardHead}>
            <span className={styles.tile} aria-hidden="true"><svg viewBox="0 0 172 148"><path d={MARK_PATH} /></svg></span>
            <span><strong>Your consultation</strong><small>With a registered doctor</small></span>
            <span className={styles.live}><i />Private</span>
          </div>
          <ul role="list" className={styles.rows}>
            <li><Glyph name="video" tone="night" size={36} /><span>Video or audio, your choice</span></li>
            <li><Glyph name="clock" tone="night" size={36} /><span>30 unhurried minutes</span></li>
            <li><Glyph name="lock" tone="night" size={36} /><span>Seen only by your care team</span></li>
          </ul>
          <p className={styles.tick}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength={1} d="M4.5 10.5l3.5 3.5 7.5-8" /></svg>
            Nothing on your statement says what it&rsquo;s for
          </p>
        </aside>
      </div>
      </div>

    </section>
  );
}
