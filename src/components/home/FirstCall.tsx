"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { firstCall, site } from "@/content/site";
import { BookButton } from "@/components/booking/BookButton";
import { ScrollTrigger } from "@/lib/gsap";
import styles from "./FirstCall.module.css";

// Section 5 · Your first 30 minutes. Certainty.
// Desktop: the photo holds still (sticky) while the four moments of the call scroll past beside it;
// the glass call card on the photo keeps time with whichever moment is in the middle of the screen.
// Without motion it is a photo and a ruled list, complete as it stands.
export function FirstCall() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { steps } = firstCall;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const triggers = items.map((item, i) =>
      ScrollTrigger.create({
        trigger: item,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: (self) => { if (self.isActive) setActive(i); },
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const now = steps[active];

  return (
    <section ref={root} id="first-call" className={`halo-ground ${styles.section}`} aria-labelledby="firstcall-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h2 id="firstcall-title" className={`heading ${styles.title}`} data-reveal>
            {firstCall.title.before} <em>{firstCall.title.em}</em> {firstCall.title.after}
          </h2>
          <p className={`lead ${styles.intro}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{firstCall.intro}</p>

          <ol className={styles.steps} role="list">
            {steps.map((s, i) => (
              <li key={s.at} className={styles.step} data-step data-active={i === active || undefined}>
                <span className={styles.at} aria-hidden="true">{s.at}<small>min</small></span>
                <div>
                  <h3 className={styles.stepTitle}><span className="sr-only">Minute {Number(s.at)}: </span>{s.title}</h3>
                  <p className={styles.stepText}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.cta} data-reveal>
            <BookButton size="lg">{site.cta.label}</BookButton>
            <p className={styles.note}>{firstCall.note}</p>
          </div>
        </div>

        <div className={styles.visualCol}>
          <figure className={styles.visual}>
            <span className={styles.halo} aria-hidden="true" />
            <div className={styles.frame}>
              <Image
                src={firstCall.image.src}
                alt={firstCall.image.alt}
                width={firstCall.image.width}
                height={firstCall.image.height}
                sizes="(max-width: 1023px) 100vw, 46vw"
                className={styles.img}
              />
              <span className={styles.shade} aria-hidden="true" />

              {/* A glass call card: who you're talking to, and where in the 30 minutes you are. */}
              <div className={`${styles.callCard} ${styles.glassDark}`} aria-hidden="true">
                <span className={styles.avatar}>Dr</span>
                <span className={styles.who}>
                  <strong>{firstCall.doctor.name}</strong>
                  <small>{firstCall.doctor.meta}</small>
                </span>
                <span className={styles.timer}>
                  <i className={styles.live} />
                  {now.at}:00
                </span>
              </div>

              <div className={`${styles.nowCard} ${styles.glassDark}`} aria-hidden="true">
                <span className={styles.nowLabel}>Root-cause call</span>
                <span key={active} className={styles.nowTitle}>{now.title}</span>
                <span className={styles.bars}>
                  {steps.map((s, i) => (
                    <i key={s.at} data-on={i <= active || undefined} />
                  ))}
                </span>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
