"use client";
// Say it in your own words. A private, three-tap check-in for men who don't have the words (or
// don't want to say them out loud): tap the phrases that sound like you, say how long and how much
// it weighs on you, and see it reflected back: what it's usually called, what the care team looks
// at, and how common it is. Nothing is stored or sent; state lives in this component only.
// Your phrases collect in a frosted "in your words" card as you tap, so it feels heard, not tested.
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Field } from "@/components/atmosphere/Field";
import { Glyph } from "@/components/atmosphere/Glyph";
import { BookButton } from "@/components/booking/BookButton";
import { site } from "@/content/site";
import { sayIt, type ConcernKey } from "@/content/sexual-health";
import styles from "./SayIt.module.css";

const ORDER: ConcernKey[] = ["erections", "timing", "desire", "nerves"];

const Person = ({ tone }: { tone?: "solid" | "soft" }) => (
  <svg viewBox="0 0 24 24" data-tone={tone}><circle cx="12" cy="7" r="4.2" /><path d="M3.8 23c.6-6 4-9.4 8.2-9.4s7.6 3.4 8.2 9.4Z" /></svg>
);

export function SayIt() {
  const [picked, setPicked] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [howLong, setHowLong] = useState<number | null>(null);
  const [weight, setWeight] = useState<number | null>(null);
  const done = step === 3;
  // The card never gets shorter than it has been (asking → result → start again), so the section's
  // end doesn't jump up under the reader.
  const cardRef = useRef<HTMLDivElement>(null);
  const [minH, setMinH] = useState(0);
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setMinH((h) => Math.max(h, el.offsetHeight)));
    ro.observe(el);
    const reset = () => setMinH(0);
    addEventListener("resize", reset);
    return () => { ro.disconnect(); removeEventListener("resize", reset); };
  }, []);

  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const reset = () => { setPicked([]); setHowLong(null); setWeight(null); setStep(0); };

  // The concern most of his phrases point to (ties: the one he tapped first), and any others.
  const concerns = useMemo(() => {
    const count = new Map<ConcernKey, number>();
    picked.forEach((i) => { const k = sayIt.phrases[i].k; count.set(k, (count.get(k) ?? 0) + 1); });
    const firstAt = (k: ConcernKey) => picked.findIndex((i) => sayIt.phrases[i].k === k);
    return [...count.keys()].sort((a, b) => (count.get(b)! - count.get(a)!) || firstAt(a) - firstAt(b));
  }, [picked]);
  const main = concerns[0] ? sayIt.concerns[concerns[0]] : null;
  const checks = [...new Set(concerns.flatMap((k) => sayIt.concerns[k].checks))];
  const echo = [howLong !== null ? sayIt.duration[howLong].toLowerCase() : null, weight !== null ? `on your mind ${sayIt.weight[weight].toLowerCase()}` : null].filter(Boolean).join(", ");

  return (
    <section id="say-it" className={styles.section} aria-labelledby="say-title">
      <Field tone="bone" />
      <div className="container">
        <div className={styles.head}>
          <h2 id="say-title" className={`heading ${styles.title}`} data-reveal>
            {sayIt.title.before} <em>{sayIt.title.em}</em>
          </h2>
          <p className={`lead ${styles.lead}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{sayIt.intro}</p>
          <p className={styles.private} data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="3" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>
            {sayIt.privacy}
          </p>
        </div>

        <div ref={cardRef} className={`grain ${styles.card}`} data-reveal="soft" data-done={done || undefined}
          style={{ "--card-h": minH ? `${minH}px` : undefined } as React.CSSProperties}>
          {!done ? (
            <div className={styles.ask}>
              <div className={styles.steps}>
                <p className={styles.count} aria-live="polite">
                  {sayIt.steps.map((_, i) => <i key={i} data-on={i <= step || undefined} />)}
                  <span>{step + 1} of {sayIt.steps.length}</span>
                </p>
                {/* All three questions share one place (the tallest sets the height), so the card
                    keeps its size from step to step; only the current one is shown. */}
                <div className={styles.stack}>
                  <div className={styles.pane} data-on={step === 0 || undefined} inert={step !== 0 ? true : undefined} aria-hidden={step !== 0 || undefined}>
                    <h3 className={styles.q}>{sayIt.steps[0]}</h3>
                    <p className={styles.hint}>Tap all that sound like you.</p>
                    <div className={styles.cloud} role="group" aria-label={sayIt.steps[0]}>
                      {sayIt.phrases.map((p, i) => (
                        <button key={p.text} type="button" className={styles.phrase} aria-pressed={picked.includes(i)} onClick={() => toggle(i)}
                          style={{ "--k": i } as React.CSSProperties}>
                          {p.text}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={styles.pane} data-on={step === 1 || undefined} inert={step !== 1 ? true : undefined} aria-hidden={step !== 1 || undefined}>
                    <h3 className={styles.q}>{sayIt.steps[1]}</h3>
                    <div className={styles.options} role="radiogroup" aria-label={sayIt.steps[1]}>
                      {sayIt.duration.map((d, i) => (
                        <button key={d} type="button" role="radio" aria-checked={howLong === i} className={styles.option} onClick={() => { setHowLong(i); setStep(2); }}>
                          <span className={styles.span} aria-hidden="true">{[0, 1, 2].map((k) => <i key={k} data-on={k <= i || undefined} />)}</span>
                          <span>{d}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={styles.pane} data-on={step === 2 || undefined} inert={step !== 2 ? true : undefined} aria-hidden={step !== 2 || undefined}>
                    <h3 className={styles.q}>{sayIt.steps[2]}</h3>
                    <div className={styles.options} role="radiogroup" aria-label={sayIt.steps[2]}>
                      {sayIt.weight.map((w, i) => (
                        <button key={w} type="button" role="radio" aria-checked={weight === i} className={styles.option} onClick={() => { setWeight(i); setStep(3); }}>
                          <span className={styles.meter} aria-hidden="true">{[0, 1, 2].map((k) => <i key={k} data-on={k <= i || undefined} style={{ "--h": k + 1 } as React.CSSProperties} />)}</span>
                          <span>{w}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.nav}>
                  {step > 0 && <button type="button" className={styles.back} onClick={() => setStep(step - 1)}>Back</button>}
                  {step === 0 && (
                    <button type="button" className={styles.next} disabled={!picked.length} onClick={() => setStep(1)}>
                      Next<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </button>
                  )}
                </div>
              </div>

              {/* In your words: what he tapped, gathered like a note to himself. */}
              <aside className={styles.words} aria-label="In your words">
                <p className={styles.wordsHead}><Glyph name="chat" tone="petrol" size={36} draw={false} />In your words</p>
                {picked.length ? (
                  <ul className={styles.quotes} role="list">
                    {picked.map((i) => <li key={i}>&ldquo;{sayIt.phrases[i].text}&rdquo;</li>)}
                  </ul>
                ) : (
                  <p className={styles.empty}>Your words will collect here. Only you can see them.</p>
                )}
                {echo && <p className={styles.echo}>{echo.charAt(0).toUpperCase() + echo.slice(1)}.</p>}
              </aside>
            </div>
          ) : (
            <div className={`${styles.result} ${styles.enter}`} aria-live="polite">
              <div className={styles.rHead}>
                <div>
                  <h3 className={styles.rTitle}>{sayIt.resultTitle.before} <em>{sayIt.resultTitle.em}</em></h3>
                  {echo && <p className={styles.rEcho}>{echo.charAt(0).toUpperCase() + echo.slice(1)}.</p>}
                </div>
                <ul className={styles.rWords} role="list" aria-label="In your words">
                  {picked.map((i, k) => <li key={i} style={{ "--k": k } as React.CSSProperties}>&ldquo;{sayIt.phrases[i].text}&rdquo;</li>)}
                </ul>
              </div>

              <div className={styles.cols}>
                {/* What it's called: the dark card, the name large. */}
                <div className={`grain ${styles.col} ${styles.cName}`} data-surface="dark">
                  <p className={styles.label}>{sayIt.resultLabel.called}</p>
                  {main && <p className={styles.name}>{main.name}</p>}
                  {main && <p className={styles.small}>{main.line}</p>}
                  {concerns.length > 1 && (
                    <p className={styles.also}>
                      <span>Also</span>
                      {concerns.slice(1).map((k) => <b key={k}>{sayIt.concerns[k].name}</b>)}
                    </p>
                  )}
                </div>

                {/* How common: the range large, beside a crowd of 50. */}
                <div className={`${styles.col} ${styles.cCommon}`}>
                  <p className={styles.label}>{sayIt.resultLabel.common}</p>
                  {main?.stat ? (
                    <div className={styles.commonRow}>
                      <div>
                        <p className={styles.stat}>{main.stat.low}<i>to</i>{main.stat.high}<span>%</span><sup>{main.stat.ref}</sup></p>
                        <p className={styles.small}>{main.stat.text}</p>
                        <p className={styles.key}><i data-tone="solid" />Low estimate <i data-tone="soft" />High estimate</p>
                      </div>
                      <span className={styles.crowd} role="img" aria-label={`${main.stat.low} to ${main.stat.high} in 100`}>
                        {Array.from({ length: 50 }, (_, k) => (
                          <Person key={k} tone={k < Math.round(main.stat!.low / 2) ? "solid" : k < Math.round(main.stat!.high / 2) ? "soft" : undefined} />
                        ))}
                      </span>
                    </div>
                  ) : (
                    <p className={styles.note}>{sayIt.desireNote}</p>
                  )}
                </div>

                {/* What the care team looks at: one row across. */}
                <div className={`${styles.col} ${styles.cChecks}`}>
                  <p className={styles.label}>{sayIt.resultLabel.behind}</p>
                  <ul className={styles.checks} role="list">
                    {checks.map((c, i) => <li key={c} style={{ "--k": i } as React.CSSProperties}><i aria-hidden="true" />{c}</li>)}
                  </ul>
                </div>
              </div>

              <div className={styles.rFoot}>
                <p className={styles.rText}>{sayIt.resultText}</p>
                <div className={styles.rActions}>
                  <BookButton program="sexual-health" priced>{site.cta.label}</BookButton>
                  <button type="button" className={styles.back} onClick={reset}>Start again</button>
                </div>
              </div>
              <ol className={styles.sources}>{sayIt.sources.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
