"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { upClose } from "@/content/site";
import styles from "./UpClose.module.css";

// Care, up close. A row of four tall cards, each holding a slow macro loop (a still until the film
// is supplied). Films play only while their card is on screen and never under reduced motion or
// Save-Data, so the row costs nothing until it is seen.
export function UpClose() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const vids = Array.from(el.querySelectorAll<HTMLVideoElement>("video"));
    if (!vids.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); }
        else v.pause();
      });
    }, { threshold: 0.35 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} id="up-close" className={styles.section} aria-labelledby="upclose-title">
      <div className="container">
        <header className={styles.head}>
          <h2 id="upclose-title" className={`heading ${styles.title}`} data-reveal>
            {upClose.title.before} <em>{upClose.title.em}</em>
          </h2>
          <p className={`lead ${styles.intro}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{upClose.intro}</p>
        </header>
        <ul className={styles.row} role="list" tabIndex={0} aria-label="What care looks like">
          {upClose.cards.map((c, i) => {
            const video = c.video as string;
            return (
            <li key={c.title} className={styles.card} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <div className={styles.media}>
                <Image src={c.poster} alt="" width={c.w} height={c.h} sizes="(max-width: 767px) 80vw, 25vw" className={styles.still} style={{ objectPosition: c.pos }} />
                {video && (
                  <video className={styles.video} muted loop playsInline preload="none" poster={c.poster} aria-hidden="true">
                    <source src={video.replace(/\.mp4$/, ".webm")} type="video/webm" />
                    <source src={video} type="video/mp4" />
                  </video>
                )}
                <span className={styles.shade} aria-hidden="true" />
              </div>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <div className={styles.chip} aria-hidden="true">
                <span className={styles.dot} />
                <span><strong>{c.chip.who}</strong><span>{c.chip.text}</span></span>
              </div>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
