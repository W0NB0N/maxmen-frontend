"use client";
// Section 2 · The questions you ask at 2 a.m.
// A private search field types his questions; each one submits and rises into a history that
// recedes in depth, while the clock moves later into the night. Scrolling is time passing.
// Then the history dissolves and the answer settles, large: "It's not just you." It rises to the
// top while the figure clears in under it: the share counts up beside 100 dots (one per 100 men)
// that light in turn, mint for the previous survey and amber for the rise since. Source bottom right.
//
// Static first: the server HTML is the complete, readable version (all questions + the answer).
// After hydration, if motion is allowed, the section switches to a sticky scroll scene (data-live).
// Atmosphere ("fog lifting"): a night light field that follows the pointer, grain, a frosted search
// field. At the answer a band of mist passes through the room and clears, leaving a low dawn glow.
import { useEffect, useRef, useState } from "react";
import { night } from "@/content/site";
import { nightCopy } from "@/content/sections-a";
import { Field } from "@/components/atmosphere/Field";
import { Glyph } from "@/components/atmosphere/Glyph";
import { ArchEdge } from "@/components/atmosphere/ArchEdge";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import styles from "./NightQuestions.module.css";

const N = night.queries.length;
const TYPE_END = 0.7; // share of the scroll spent on questions
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3); // decelerate, like the brand curve
const STAT_VALUE = parseFloat(night.figure.value); // 27.3
const STAT_NOW = nightCopy.statNow.share; // dots lit now (of 100)
const STAT_BEFORE = nightCopy.statBefore.share; // dots lit in the previous survey
const STAT_PREV = parseFloat(nightCopy.statBefore.label); // 22.9
const SEX = nightCopy.sexual;

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.glyphSm} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function NightQuestions() {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    setLive(true);
  }, []);

  useEffect(() => {
    if (!live) return;
    const el = root.current!;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const typed = q<HTMLSpanElement>("[data-typed]");
    const time = q<HTMLSpanElement>("[data-time]");
    const field = q<HTMLDivElement>("[data-field]");
    const scene = q<HTMLDivElement>("[data-scene]");
    const title = q<HTMLHeadingElement>("[data-title]");
    const answer = q<HTMLDivElement>("[data-answer]");
    const figure = q<HTMLDivElement>("[data-figure]");
    const veil = q<HTMLSpanElement>("[data-veil]");
    const glow = q<HTMLSpanElement>("[data-glow]");
    const items = Array.from(el.querySelectorAll<HTMLLIElement>("[data-item]"));
    const dots = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-dot]"));
    const num = q<HTMLSpanElement>("[data-num]");
    const source = q<HTMLDivElement>("[data-source]");
    const panelA = q<HTMLDivElement>('[data-panel="a"]');
    const panelB = q<HTMLDivElement>('[data-panel="b"]');
    const srcA = q<HTMLParagraphElement>('[data-for="a"]');
    const srcB = q<HTMLParagraphElement>('[data-for="b"]');
    const bars = Array.from(el.querySelectorAll<HTMLElement>("[data-bar]"));
    const ageNums = Array.from(el.querySelectorAll<HTMLElement>("[data-age]"));
    let lastOn = -1;
    const ROW = () => (window.innerWidth < 768 ? 46 : 56);

    let last = -1;
    const render = (p: number) => {
      if (Math.abs(p - last) < 0.0004) return;
      last = p;
      const seg = TYPE_END / N;
      const i = Math.min(N, Math.floor(p / seg));
      const local = i < N ? (p - i * seg) / seg : 1;
      const typing = clamp(local / 0.6);
      const commit = i < N ? ease(clamp((local - 0.7) / 0.3)) : 0;

      // Field: type the current question, then hand it to the history as it rises.
      if (i < N) {
        const text = night.queries[i].q;
        typed.textContent = commit > 0 ? "" : text.slice(0, Math.round(text.length * typing));
        time.textContent = night.queries[i].t;
        field.dataset.state = commit > 0 ? "sent" : typing >= 1 ? "full" : typing > 0 ? "typing" : "empty";
      } else {
        typed.textContent = "";
        time.textContent = night.queries[N - 1].t;
        field.dataset.state = "empty";
      }

      // History: committed questions stack upward and recede (fade, blur, scale), never past the
      // room between the title and the field (short screens show fewer rows).
      const row = ROW();
      const room = field.getBoundingClientRect().top - title.getBoundingClientRect().bottom - 24;
      const maxRows = Math.max(1, room / row);
      items.forEach((li, k) => {
        let h: number | null = null; // depth: 0 = newest, sitting just above the field
        if (k < i) h = i - 1 - k + commit;
        else if (k === i && commit > 0) h = commit - 1;
        if (h === null) { li.style.opacity = "0"; return; }
        const d = Math.max(0, h);
        const fit = clamp(maxRows - (h + 1) + 0.5); // fades the row that would reach the title
        li.style.opacity = String(h < 0 ? clamp(1 + h * 0.4 + commit) : clamp(1 - d * 0.19) * fit);
        li.style.transform = `translate3d(0, ${-(h + 1) * row}px, 0) scale(${1 - d * 0.028})`;
        li.style.filter = d > 0.05 ? `blur(${(d * 0.7).toFixed(2)}px)` : "none";
      });

      // Resolution: the night dissolves and the answer settles, centred and large; then it rises
      // and shrinks to the top while the figure clears in under it.
      const r = ease(clamp((p - 0.62) / 0.1));
      scene.style.opacity = String(1 - r);
      scene.style.transform = `translate3d(0, ${-28 * r}px, 0)`;
      scene.style.filter = r > 0.01 ? `blur(${(r * 8).toFixed(2)}px)` : "none";
      title.style.opacity = String(1 - r);
      const v = clamp((p - 0.6) / 0.18);
      veil.style.opacity = String(Math.sin(Math.PI * v) * 0.9);
      veil.style.transform = `translate3d(0, ${(1 - v) * 18}%, 0)`;
      const a = ease(clamp((p - 0.67) / 0.08));
      const m = ease(clamp((p - 0.78) / 0.09));
      const lift = scene.parentElement!.clientHeight * (innerWidth < 768 ? 0.24 : 0.25); // the sticky stage
      answer.style.opacity = String(a);
      answer.style.transform = `translate3d(0, ${16 * (1 - a) - lift * m}px, 0) scale(${1 - 0.42 * m})`;
      answer.style.filter = a < 0.995 ? `blur(${((1 - a) * 12).toFixed(2)}px)` : "none";
      glow.style.opacity = String(a);
      const f = ease(clamp((p - 0.82) / 0.08));
      figure.style.opacity = String(f);
      // The figure starts just under the centred answer and rises with it into the space it leaves.
      figure.style.transform = `translate3d(0, ${24 * (1 - f) - lift * m * 0.85}px, 0)`;
      figure.style.filter = f < 0.995 ? `blur(${((1 - f) * 10).toFixed(2)}px)` : "none";
      source.style.opacity = String(f);
      // Dots light in reading order; the number counts with them.
      const lit = clamp((p - 0.84) / 0.1);
      const on = Math.round(lit * STAT_NOW);
      if (on !== lastOn) {
        lastOn = on;
        dots.forEach((d, k) => d.toggleAttribute("data-on", k < on));
      }
      // The number follows the dots: up to the previous survey's 22.9 with the mint ones, then the
      // rise to 27.3 with the amber ones.
      const dl = lit * STAT_NOW;
      const shown = dl <= STAT_BEFORE ? (dl / STAT_BEFORE) * STAT_PREV : STAT_PREV + ((dl - STAT_BEFORE) / (STAT_NOW - STAT_BEFORE)) * (STAT_VALUE - STAT_PREV);
      num.textContent = shown.toFixed(1);

      // Second figure. Wide screens: it clears in beside the first, a beat later. Phones: the first
      // gives way to it. Bars grow and the numbers count with them.
      const narrow = innerWidth < 900;
      const sw = narrow ? ease(clamp((p - 0.9) / 0.04)) : 1;
      const b2 = narrow ? sw : ease(clamp((p - 0.85) / 0.06));
      panelA.style.opacity = String(1 - sw * (narrow ? 1 : 0));
      panelB.style.opacity = String(b2);
      panelB.style.transform = `translate3d(0, ${18 * (1 - b2)}px, 0)`;
      // Phones: each source shares one place and shows with its own figure.
      srcA.style.opacity = narrow ? String(1 - sw) : "";
      srcB.style.opacity = narrow ? String(sw) : "";
      const g = ease(clamp(narrow ? (p - 0.92) / 0.06 : (p - 0.87) / 0.09));
      bars.forEach((bar) => { bar.style.scale = `${g.toFixed(4)} 1`; });
      ageNums.forEach((n) => { n.textContent = (parseFloat(n.dataset.age!) * g).toFixed(1); });
      el.toggleAttribute("data-people", g > 0.15);
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => render(self.progress),
    });
    render(st.progress);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => { st.kill(); window.removeEventListener("load", refresh); gsap.set([scene, title, answer, figure, veil, glow, source, ...items], { clearProps: "all" }); dots.forEach((d) => d.setAttribute("data-on", "")); num.textContent = String(STAT_VALUE);
      gsap.set([panelA, panelB, srcA, srcB, ...bars], { clearProps: "all" }); ageNums.forEach((n) => { n.textContent = n.dataset.age!; }); el.removeAttribute("data-people"); };
  }, [live]);

  return (
    <section ref={root} className={styles.section} data-theme="night" data-live={live || undefined} data-curtain aria-labelledby="night-title">
      <ArchEdge to="dark" />
      <div className={styles.stage}>
        <Field tone="night" />
        <span className={styles.glow} data-glow aria-hidden="true" />
        <span className={styles.topfade} aria-hidden="true" />
        <span className={styles.bottomfade} aria-hidden="true" />
        <span className={styles.veil} data-veil aria-hidden="true" />
        <h2 id="night-title" className={`heading ${styles.title}`} data-title>
          {night.title.before} <em>{night.title.em}</em>
        </h2>

        <div className={styles.scene} data-scene>
          <ol className={styles.history} aria-label="Questions men search for, late at night">
            {night.queries.map((item) => (
              <li key={item.q} className={styles.item} data-item>
                <ClockIcon />
                <span className={styles.q}>{item.q}</span>
                <span className={styles.t}>{item.t}</span>
              </li>
            ))}
          </ol>

          <div className={styles.field} data-field data-state="empty" aria-hidden="true">
            <Glyph name="find" tone="night" size={44} draw={false} className={styles.lens} />
            <span className={styles.input}>
              <span data-typed />
              <span className={styles.caret} />
              <span className={styles.placeholder}>{night.field}</span>
            </span>
            <span className={styles.time}><span className={styles.note}>{nightCopy.fieldNote}</span><span data-time>{night.queries[0].t}</span></span>
          </div>
        </div>

        <div className={styles.resolve}>
          <div className={styles.answer} data-answer>
            <p className={`display ${styles.answerLine}`}>
              {night.answer.before} <em>{night.answer.em}</em>
            </p>
          </div>
          <figure className={styles.figure} data-figure>
            {/* Two figures: weight (national survey) and sexual wellness (community study). Side by
                side on wide screens; on phones the second replaces the first as you scroll. */}
            <div className={styles.panel} data-panel="a">
              <div className={styles.stat}>
                <p className={styles.value}><span data-num>{STAT_VALUE}</span><span className={styles.pct}>%</span></p>
                <p className={styles.statLead}>{nightCopy.statLead}<sup className={styles.ref}>1</sup></p>
                <ul className={styles.legend} role="list">
                  <li data-k="before"><i aria-hidden="true" />{nightCopy.statBefore.label}</li>
                  <li data-k="now"><i aria-hidden="true" />{nightCopy.statNow.label}</li>
                </ul>
              </div>
              <div className={styles.dots} role="img" aria-label={`${STAT_NOW} in 100 men now, up from ${STAT_BEFORE} in 100.`}>
                {Array.from({ length: 100 }, (_, k) => (
                  <span key={k} data-dot data-on="" data-k={k < STAT_BEFORE ? "before" : k < STAT_NOW ? "now" : undefined} />
                ))}
                <figcaption className={styles.dotsCaption}>{nightCopy.statCaption}</figcaption>
              </div>
            </div>
            <div className={styles.panel} data-panel="b">
              <div className={styles.stat}>
                <p className={styles.value} aria-label="1 in 6"><span>1</span><span className={styles.of}>in</span><span>6</span></p>
                <p className={styles.statLead}>{SEX.lead}<sup className={styles.ref}>2</sup></p>
              </div>
              {/* Six men, one lit: the figure at a glance. */}
              <span className={styles.people} aria-hidden="true">
                {Array.from({ length: 6 }, (_, k) => (
                  <svg key={k} viewBox="0 0 24 24" data-lit={k === 1 || undefined}><circle cx="12" cy="7" r="4.2" /><path d="M3.8 23c.6-6 4-9.4 8.2-9.4s7.6 3.4 8.2 9.4Z" /></svg>
                ))}
              </span>
              <div className={styles.ageChart} role="img" aria-label={`About 1 in 6 men. ${SEX.ages.map((g) => `${g.label}: ${g.value}%`).join(", ")}`}>
                {SEX.ages.map((g, i) => (
                  <span key={g.label} className={styles.ageRow} data-k={i}>
                    <span className={styles.ageLabel}>{g.label}</span>
                    <span className={styles.ageTrack}><i data-bar style={{ "--w": g.value / 30 } as React.CSSProperties} /></span>
                    <b className={styles.ageValue}><span data-age={g.value}>{g.value}</span>%</b>
                  </span>
                ))}
                <span className={styles.dotsCaption}>{SEX.caption}</span>
              </div>
            </div>
          </figure>
        </div>
        {/* Sources: bottom left of the scene on wide screens (clear of the booking bar), above the
            bar on phones, each with its own figure. */}
        <div className={styles.source} data-source>
          <p data-for="a"><sup>1</sup> {nightCopy.figureSource}</p>
          <p data-for="b"><sup>2</sup> {SEX.source}</p>
        </div>
      </div>
    </section>
  );
}
