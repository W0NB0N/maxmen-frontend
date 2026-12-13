"use client";
// Section 1 · Hero. One golden-hour photograph in a rounded panel that fits the first screen.
// The line sits centred on it; a small brand line sits bottom left. Nothing else: booking is the
// glass bar that rises at the foot of the screen. Parallax moves only the photo inside the panel;
// scrolling away, the photo sinks slower than the page and darkens.
import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import { hero as homeHero } from "@/content/site";
import { fogSrc } from "@/components/atmosphere/FogImage";
import { gsap } from "@/lib/gsap";
import styles from "./Hero.module.css";

type Img = { src: string; width: number; height: number; position?: string };
export type HeroData = { title: { before: string; em: string; after: string }; brand: string; desktop: Img; phone: Img };
const HOME: HeroData = {
  title: homeHero.title, brand: homeHero.brand, desktop: { ...homeHero.image.desktop, position: "55% 45%" },
  phone: { src: "/photos/hero/man-golden-light-tall.webp", width: 1024, height: 1536, position: "50% 30%" },
};

export function Hero({ data = HOME }: { data?: HeroData }) {
  const hero = data;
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

  // Art direction: the man in golden light, wide on large screens and a tall crop on phones.
  // The photo is mood, not information (the headline carries the message), so its alt is empty.
  const { phone } = hero;
  const image = { desktop: hero.desktop };
  const { props: desk } = getImageProps({ src: image.desktop.src, width: image.desktop.width, height: image.desktop.height, alt: "", sizes: "100vw", quality: 80, priority: true });
  const { props: mob } = getImageProps({ src: phone.src, width: phone.width, height: phone.height, alt: "", sizes: "100vw", quality: 78 });
  return (
    <section ref={root} id="top" className={`${styles.hero} on-dark`} aria-labelledby="hero-title" data-pointer>
      <div className={styles.frame} data-surface="dark" data-hero-frame>
      <div className={styles.media}>
        <div className={styles.photo}>
          <div className={styles.move} data-hero-move style={{ "--pos": hero.desktop.position, "--pos-m": phone.position } as React.CSSProperties}>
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

      {/* One line, centred on the photograph. Booking lives in the glass bar at the foot of the screen. */}
      <div className={styles.inner}>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.line} style={{ "--l": 0 } as React.CSSProperties}>{hero.title.before}</span>{" "}
          <span className={styles.line} style={{ "--l": 1 } as React.CSSProperties}><em>{hero.title.em}</em></span>{" "}
          <span className={styles.line} style={{ "--l": 2 } as React.CSSProperties}>{hero.title.after}</span>
        </h1>
      </div>
      <p className={styles.brand}>{hero.brand}</p>
      </div>
    </section>
  );
}
