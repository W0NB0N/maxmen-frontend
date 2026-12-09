"use client";
// Section 4 · It's rarely just one thing.
// Three beats: the tangle (four everyday things knot into one symptom), the untangle (the knot splits
// into three strands, one per expert) and the proof (a shared care thread). Desktop with motion: one
// pinned stage scrubbed by scroll. Phones: the beats stack, the knot drawn as a vertical braid, each
// beat playing as it arrives. Reduced motion / no JS: the three beats as finished static frames.
// Only opacity, transforms and stroke-dashoffset animate.
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import { onePlan } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { H, V, hKnotOnly, hStrands, hTangle, vSplitKnot, vStrands, vTangle } from "./oneplan-geometry";
import styles from "./OnePlan.module.css";

type Mode = "frames" | "pinned";
const SPRING = "back.out(1.4)";

function Title() {
  return (
    <h2 id="oneplan-title" className={`heading ${styles.title}`}>
      {onePlan.title.before} <em>{onePlan.title.em}</em> {onePlan.title.after}
    </h2>
  );
}

function Thread() {
  const { thread } = onePlan;
  return (
    <div className={styles.card} data-card>
      <div className={styles.cardHead}>
        <div>
          <p className={styles.cardTitle}>{thread.title}</p>
          <p className={styles.cardSub}>Doctor · Therapist · Health coach</p>
        </div>
        <span className={styles.avatars} aria-hidden="true">
          {thread.messages.map((m) => <i key={m.initial}>{m.initial}</i>)}
        </span>
      </div>
      <ul className={styles.msgs} role="list">
        {thread.messages.map((m) => (
          <li key={m.who} className={styles.msg} data-msg>
            <span className={styles.msgAvatar} aria-hidden="true">{m.initial}</span>
            <span className={styles.msgBody}>
              <span className={styles.msgWho}><strong>{m.who}</strong> <span>{m.role}</span></span>
              <span className={styles.msgText}>{m.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.cardNote}>{thread.note}</p>
    </div>
  );
}

/* ---- Desktop stage: one wide drawing, three beats in place ---------------------------------- */
function Stage() {
  return (
    <div className={styles.visual}>
      <svg viewBox={H.vb} className={styles.art} aria-hidden="true">
        <g data-beat1>
          {onePlan.tangle.map((w, i) => {
            const y = H.words[i].y;
            const long = w.length > 20;
            return (
              <text key={w} x={H.words[i].x} y={long ? y - 18 : y} className={styles.word} textAnchor="end" data-word>
                {long ? (<><tspan x={H.words[i].x}>a doubt that</tspan><tspan x={H.words[i].x} dy="22">won&apos;t switch off</tspan></>) : w}
              </text>
            );
          })}
          {hTangle.map((d, i) => <path key={i} d={d} pathLength={1} className={styles.line} data-line />)}
          <text x={H.knot[0]} y={H.knot[1] + 104} textAnchor="middle" className={styles.knotLabel} data-knot-label>{onePlan.knot}</text>
        </g>
        <g data-beat2>
          {hKnotOnly.map((d, i) => <path key={i} d={d} pathLength={1} className={`${styles.line} ${styles.faint}`} data-core />)}
          {hStrands.map((d, i) => <path key={i} d={d} pathLength={1} className={styles.strand} data-strand />)}
          {onePlan.experts.map((e, i) => (
            <g key={e.role} data-expert>
              <circle cx={H.experts[i].x} cy={H.experts[i].y} r={6} className={styles.node} />
              <text x={H.experts[i].x + 20} y={H.experts[i].y - 4} className={styles.role}>{e.role}</text>
              <text x={H.experts[i].x + 20} y={H.experts[i].y + 18} className={styles.covers}>{e.covers}</text>
            </g>
          ))}
        </g>
      </svg>
      <div className={styles.cardWrap}><Thread /></div>
    </div>
  );
}

/* ---- Frames: phones and reduced motion ------------------------------------------------------- */
function Frames() {
  return (
    <ol className={styles.frames} role="list">
      <li className={styles.frame} data-frame="1">
        <p className={styles.frameLabel}>The tangle</p>
        <svg viewBox={V.tangleVb} className={styles.frameArt} role="img" aria-label={`${onePlan.tangle.join(", ")}: all showing up as the same symptom.`}>
          {onePlan.tangle.map((w, i) => (
            <text key={w} x={24} y={V.wordsY[i]} className={styles.word} data-word>{w}</text>
          ))}
          {vTangle.map((d, i) => <path key={i} d={d} pathLength={1} className={styles.line} data-line />)}
          <text x={V.knot[0]} y={V.knot[1] + 92} textAnchor="middle" className={styles.knotLabel} data-knot-label>{onePlan.knot}</text>
        </svg>
      </li>
      <li className={styles.frame} data-frame="2">
        <p className={styles.frameLabel}>The untangle</p>
        <svg viewBox={V.splitVb} className={styles.frameArt} role="img" aria-label={onePlan.experts.map((e) => `${e.role}: ${e.covers}`).join(". ")}>
          {vSplitKnot.map((d, i) => <path key={i} d={d} pathLength={1} className={`${styles.line} ${styles.faint}`} data-core />)}
          {vStrands.map((d, i) => <path key={i} d={d} pathLength={1} className={styles.strand} data-strand />)}
          {onePlan.experts.map((e, i) => (
            <g key={e.role} data-expert>
              <circle cx={V.experts[i].x} cy={V.experts[i].y} r={6} className={styles.node} />
              <text x={96} y={V.experts[i].y - 2} className={styles.role}>{e.role}</text>
              <text x={96} y={V.experts[i].y + 22} className={styles.covers}>{e.covers}</text>
            </g>
          ))}
        </svg>
      </li>
      <li className={styles.frame} data-frame="3">
        <p className={styles.frameLabel}>One thread</p>
        <Thread />
      </li>
    </ol>
  );
}

export function OnePlan() {
  const root = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("frames");
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const m = document.documentElement.classList.contains("motion");
    setMotion(m);
    const mq = window.matchMedia("(min-width: 1024px)");
    const pick = () => setMode(m && mq.matches ? "pinned" : "frames");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useGSAP(() => {
    const el = root.current;
    if (!el || !motion) return;
    const q = gsap.utils.selector(el);
    const draw = (t: gsap.core.Timeline, sel: string | Element[], at: number, dur = 0.5, stagger = 0.12) =>
      t.fromTo(sel, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur, stagger, ease: "power2.inOut" }, at);
    const rise = (t: gsap.core.Timeline, sel: string | Element[], at: number, stagger = 0.1, y = 12) =>
      t.fromTo(sel, { opacity: 0, y }, { opacity: 1, y: 0, duration: 0.45, stagger, ease: SPRING }, at);

    if (mode === "pinned") {
      gsap.set(q("[data-line],[data-strand]"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q("[data-core]"), { strokeDasharray: 1, opacity: 0, strokeDashoffset: 0 });
      gsap.set(q("[data-word],[data-knot-label],[data-expert],[data-msg],[data-payoff]"), { opacity: 0 });
      const t = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
      });
      // Beat 1 · the tangle
      rise(t, q("[data-word]"), 0, 0.22, 10);
      draw(t, q("[data-line]"), 0.1, 0.9, 0.22);
      rise(t, q("[data-knot-label]"), 1.0);
      // Beat 2 · the untangle: the loose ends let go, the knot thins, three strands pull out
      t.to(q("[data-word], [data-knot-label]"), { opacity: 0, duration: 0.35 }, 2.05);
      t.to(q("[data-line]"), { opacity: 0, duration: 0.35 }, 2.05);
      t.set(q("[data-core]"), { opacity: 0.9 }, 2.05);
      t.to(q("[data-core]"), { opacity: 0, duration: 0.6 }, 2.5);
      draw(t, q("[data-strand]"), 2.25, 0.6, 0.12);
      rise(t, q("[data-expert]"), 2.6, 0.12);
      // Beat 3 · the proof: the drawing steps back, the shared thread arrives
      t.to(q("svg"), { opacity: 0, scale: 0.96, transformOrigin: "50% 50%", duration: 0.5 }, 3.5);
      t.fromTo(q("[data-card]"), { opacity: 0, y: 36, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: SPRING }, 3.6);
      rise(t, q("[data-msg]"), 4.0, 0.35, 16);
      rise(t, q("[data-payoff]"), 5.1, 0, 12);
      t.to({}, { duration: 0.4 });
      return;
    }

    // Frames with motion: each beat plays once as it arrives.
    gsap.set(q("[data-line],[data-strand],[data-core]"), { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(q("[data-word],[data-knot-label],[data-expert],[data-card],[data-msg],[data-payoff]"), { opacity: 0 });
    q("[data-frame]").forEach((frame) => {
      const f = gsap.utils.selector(frame);
      const t = gsap.timeline({ paused: true });
      rise(t, f("[data-word]"), 0, 0.12, 8);
      draw(t, f("[data-line]"), 0.15, 1.2, 0.15);
      rise(t, f("[data-knot-label]"), 1.3);
      draw(t, f("[data-core]"), 0, 0.6, 0.06);
      draw(t, f("[data-strand]"), 0.4, 0.9, 0.15);
      rise(t, f("[data-expert]"), 0.9, 0.15);
      rise(t, f("[data-card]"), 0, 0, 24);
      rise(t, f("[data-msg]"), 0.35, 0.3, 14);
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { t.play(); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(frame);
    });
    rise(gsap.timeline({ scrollTrigger: { trigger: q("[data-payoff]")[0], start: "top 85%" } }), q("[data-payoff]"), 0);
  }, { scope: root, dependencies: [mode, motion], revertOnUpdate: true });

  return (
    <section
      ref={root}
      id="one-plan"
      className={styles.section}
      data-mode={mode}
      aria-labelledby="oneplan-title"
    >
      <div className={styles.stage}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.copy}>
            <Title />
            <p className={styles.intro}>{onePlan.intro}</p>
            {mode === "pinned" && <p className={styles.payoff} data-payoff>{onePlan.payoff}</p>}
          </div>
          {mode === "pinned" ? <Stage /> : <Frames />}
          {mode === "frames" && <p className={styles.payoff} data-payoff>{onePlan.payoff}</p>}
        </div>
      </div>
    </section>
  );
}
