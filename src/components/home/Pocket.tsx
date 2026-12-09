"use client";
import { useEffect, useRef, useState } from "react";
import { pocket } from "@/content/site";
import { pocketScreen } from "@/content/sections-b";
import { Field } from "@/components/atmosphere/Field";
import { Glyph, type GlyphName } from "@/components/atmosphere/Glyph";
import { MARK_PATH } from "@/components/brand/paths";
import styles from "./Pocket.module.css";

// Section · Then, a plan that lives in your pocket.
// One phone, straight on and cropped by its panel, rendered in the illustration language: its screen
// is mist over two orbs of light (Lume and a little dawn), the week sits inside frosted rings with
// hairline light edges, and grain lies over everything. Two glass notes float off the phone, each a
// real moment of care. No outcomes, no health numbers, no condition names. The three promises sit
// beneath as glyph tiles. Motion ("clear"): the light rises, the phone settles, the rings breathe in
// once, the knob slides to "This week", the notes clear in out of a soft blur.

const POINT_GLYPH: Record<string, GlyphName> = { checkin: "calendar", thread: "chat", adjust: "repeat" };

export function Pocket() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [noteA, noteB] = pocketScreen.cards;
  return (
    <section id="pocket" className={styles.section} aria-labelledby="pocket-title">
      <Field tone="bone" className={styles.field} />
      <div className="container">
        {/* One panel: the words on the left, the phone cropped by the panel's edge on the right. */}
        <div ref={ref} className={styles.panel} data-seen={seen || undefined} data-in={seen || undefined} data-pointer>
          <span className={`${styles.orb} ${styles.orbA}`} aria-hidden="true" />
          <span className={`${styles.orb} ${styles.orbB}`} aria-hidden="true" />
          <span className={styles.panelGrain} aria-hidden="true" />

          <div className={styles.copy}>
            <h2 id="pocket-title" className={`heading ${styles.title}`} data-reveal>
              {pocket.title.before} <em>{pocket.title.em}</em>
            </h2>
            <p className={styles.intro} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{pocket.intro}</p>
            <ul className={styles.points} role="list">
              {pocket.points.map((p, i) => (
                <li key={p.title} data-reveal data-glyph-host style={{ "--i": i + 2 } as React.CSSProperties}>
                  <Glyph name={POINT_GLYPH[p.icon] ?? "check"} tone={i === 1 ? "mist" : i === 2 ? "dawn" : "lume"} size={40} />
                  <span><b>{p.title}</b><span>{p.text}</span></span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.stage} aria-hidden="true">

          <div className={styles.device}>
            <span className={`${styles.btn} ${styles.action}`} />
            <span className={`${styles.btn} ${styles.volUp}`} />
            <span className={`${styles.btn} ${styles.volDown}`} />
            <span className={`${styles.btn} ${styles.power}`} />
            <div className={styles.bezel}>
              <div className={styles.screen}>
                <span className={styles.glow} />
                <span className={styles.glowWarm} />
                <span className={styles.island} />
                <div className={styles.status}>
                  <span>9:41</span>
                  <span className={styles.statusIcons}>
                    <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="6" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                    <span className={styles.battery}><i /></span>
                  </span>
                </div>

                <div className={styles.rings}>
                  <span className={styles.ring3} /><span className={styles.ring2} /><span className={styles.ring1} />
                  <svg className={styles.arc} viewBox="0 0 200 200">
                    <defs><path id="pocket-arc" d="M30 100a70 70 0 0 1 140 0" /></defs>
                    <text><textPath href="#pocket-arc" startOffset="50%" textAnchor="middle">{pocketScreen.arc}</textPath></text>
                  </svg>
                  <span className={styles.core}><svg viewBox="0 0 172 148"><path d={MARK_PATH} /></svg></span>
                </div>

                <div className={styles.track}>
                  <span className={styles.rail}><i className={styles.fill} /><span className={styles.knob} /></span>
                  <span className={styles.labels}>{pocketScreen.track.map((t) => <span key={t}>{t}</span>)}</span>
                </div>
                <p className={styles.line}>{pocketScreen.line}</p>

                <div className={styles.tiles}>
                  {pocketScreen.tiles.map((t, i) => (
                    <span key={t.label}>
                      <Glyph name={t.glyph} tone={i === 1 ? "dawn" : i === 2 ? "mist" : "lume"} size={44} className={styles.tileGlyph} />
                      <b>{t.label}</b>
                      <small>{t.status}</small>
                    </span>
                  ))}
                </div>
                <span className={styles.home} />
                <span className={styles.screenGrain} />
              </div>
            </div>
          </div>

          {/* Two glass notes, floating off the phone. */}
          <div className={`${styles.float} ${styles.floatL}`}>
            <span className={styles.fHead}>
              <Glyph name={noteA.glyph} tone="lume" size={40} />
              <b>{noteA.title}</b>
            </span>
            <span className={styles.fText}>{noteA.text}</span>
            <span className={styles.tags}>{"tags" in noteA && noteA.tags.map((t) => <em key={t}>{t}</em>)}</span>
          </div>
          <div className={`${styles.float} ${styles.floatR}`}>
            <span className={styles.fHead}>
              <Glyph name={noteB.glyph} tone="dawn" size={40} />
              <b>{noteB.title}</b>
              {"badge" in noteB && <span className={styles.badge}><i />{noteB.badge}</span>}
            </span>
            <span className={styles.fText}>{noteB.text}</span>
          </div>
          </div>
        </div>

      </div>
    </section>
  );
}
