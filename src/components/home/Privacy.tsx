"use client";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { privacy } from "@/content/site";
import { MARK_PATH } from "@/components/brand/paths";
import { gsap } from "@/lib/gsap";
import styles from "./Privacy.module.css";

const ICONS: Record<string, React.ReactNode> = {
  box: <><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" /><path d="M4 8.5 12 13l8-4.5M12 13v7" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  bell: <><path d="M6.5 16.5h11l-1.4-2.2V10a4.1 4.1 0 0 0-8.2 0v4.3z" /><path d="M10.2 19a1.9 1.9 0 0 0 3.6 0" /></>,
  toggle: <><rect x="3.5" y="7.5" width="17" height="9" rx="4.5" /><circle cx="16" cy="12" r="2.6" /></>,
};

// Section 9 · Nobody needs to know but you. A near-black room with one soft light on a phone.
// The phone is built in CSS to iPhone proportions: titanium band, buttons, island, a real photograph
// as wallpaper, iOS lock-screen type and materials. It turns toward you as you scroll in.
export function Privacy() {
  const root = useRef<HTMLElement>(null);
  const { lock } = privacy;

  useGSAP(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    gsap.fromTo(`.${styles.device}`, { rotateY: -22, rotateX: 8, y: 40 }, {
      rotateY: -8, rotateX: 3, y: 0, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 0.6 },
    });
  }, { scope: root });

  return (
    <section ref={root} id="privacy" className={styles.section} data-theme="night" aria-labelledby="privacy-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 id="privacy-title" className={`heading ${styles.title}`} data-reveal>
            {privacy.title.before} <em>{privacy.title.em}</em>
          </h2>
          <p className={styles.intro} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{privacy.intro}</p>
          <ul className={styles.promises} role="list">
            {privacy.promises.map((p, i) => (
              <li key={p.title} className={styles.promise} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className={styles.iconTile} aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[p.icon]}</svg></span>
                <span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className={styles.stage} aria-hidden="true">
          <span className={styles.light} />
          <div className={styles.device}>
            <span className={`${styles.btn} ${styles.action}`} />
            <span className={`${styles.btn} ${styles.volUp}`} />
            <span className={`${styles.btn} ${styles.volDown}`} />
            <span className={`${styles.btn} ${styles.power}`} />
            <div className={styles.bezel}>
              <div className={styles.screen}>
                <span className={styles.wall} style={{ backgroundImage: "url(/photos/wallpaper.webp)" }} />
                <span className={styles.island}><i /></span>
                <div className={styles.status}>
                  <span />
                  <span className={styles.statusIcons}>
                    <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="6" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                    <svg viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.2 6.6a6.8 6.8 0 0 1 9.6 0l-1.6 1.6a4.5 4.5 0 0 0-6.4 0zM.8 4.2a10.2 10.2 0 0 1 14.4 0l-1.6 1.6a7.9 7.9 0 0 0-11.2 0z" /></svg>
                    <span className={styles.battery}><i /></span>
                  </span>
                </div>
                <svg className={styles.lockGlyph} viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
                <p className={styles.date}>{lock.date}</p>
                <p className={styles.time}>{lock.time}</p>

                <div className={styles.note} data-reveal style={{ "--i": 3 } as React.CSSProperties}>
                  <span className={styles.appIcon}><svg viewBox="0 0 172 148"><path d={MARK_PATH} /></svg></span>
                  <span className={styles.noteBody}>
                    <span className={styles.noteHead}><strong>{lock.app}</strong><small>{lock.ago}</small></span>
                    <span className={styles.noteText}>{lock.text}</span>
                  </span>
                </div>

                <span className={`${styles.quick} ${styles.torch}`}><svg viewBox="0 0 24 24"><path d="M8 3h8l-1.5 5v12a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V8z" /><path d="M12 12v2" /></svg></span>
                <span className={`${styles.quick} ${styles.camera}`}><svg viewBox="0 0 24 24"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.3l1.4-2h5.6l1.4 2h2.3A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" /><circle cx="12" cy="12.8" r="3.4" /></svg></span>
                <span className={styles.home} />
                <span className={styles.glare} />
              </div>
            </div>
          </div>
          <span className={styles.floor} />
          <figcaption className={styles.caption}>The only thing a notification from us will ever say.</figcaption>
        </figure>
      </div>
    </section>
  );
}
