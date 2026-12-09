"use client";
// The booking overlay shell: a bottom sheet on phones, a centred card on larger screens.
// - Native <dialog> with showModal(): focus trap, Escape to close, inert page behind.
// - The Android back gesture closes it: opening pushes a history entry, popstate closes.
// - Step 0 (program chooser) is built here. The phone → pay → OTP → details steps come next.
import { useEffect, useRef } from "react";
import { Glyph } from "@/components/atmosphere/Glyph";
import type { Program } from "@/content/site";
import { bookingChoices } from "@/content/sections-b";
import { useBooking } from "./BookingProvider";
import styles from "./BookingSheet.module.css";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const choices: { id: Program; title: string; text: string }[] = [
  { id: "sexual-health", title: "Sexual health", text: "Erections, timing, desire, confidence." },
  { id: "weight-loss", title: "Weight loss", text: "Belly fat, weight, energy." },
  { id: "unsure", title: "Not sure yet", text: "We'll figure it out together." },
];

export function BookingSheet() {
  const { isOpen, program, closeBooking, setProgram } = useBooking();
  const ref = useRef<HTMLDialogElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) {
      d.showModal();
      lockScroll();
      history.pushState({ mmSheet: true }, "");
      pushed.current = true;
    } else if (!isOpen && d.open) {
      d.close();
      unlockScroll();
      if (pushed.current && history.state?.mmSheet) history.back();
      pushed.current = false;
    }
  }, [isOpen]);

  useEffect(() => {
    const onPop = () => {
      if (ref.current?.open) {
        pushed.current = false;
        closeBooking();
      }
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [closeBooking]);

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby="booking-title"
      onCancel={(e) => { e.preventDefault(); closeBooking(); }}
      onClick={(e) => { if (e.target === ref.current) closeBooking(); }}
    >
      <div className={styles.panel} data-lenis-prevent>
        <span className={`${styles.light} ${styles.lightA}`} aria-hidden="true" />
        <span className={`${styles.light} ${styles.lightB}`} aria-hidden="true" />
        <div className={styles.grip} aria-hidden="true" />
        <header className={styles.head}>
          <p className={styles.step}>Step 1 of 5 · About 2 minutes</p>
          <button type="button" className={styles.close} onClick={closeBooking} aria-label="Close booking">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7 7 17M7 7l10 10" /></svg>
          </button>
        </header>
        <div className={styles.progress} aria-hidden="true"><span style={{ width: "20%" }} /></div>

        {program === null ? (
          <>
            <h2 id="booking-title" className={`heading ${styles.title}`}>What would you like <em>help</em> with?</h2>
            <p className={styles.lede}>Pick one. You can talk about anything on the call.</p>
            <ul className={styles.choices} role="list">
              {choices.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={styles.choice}
                    data-glyph-host
                    onClick={() => setProgram(c.id)}
                  >
                    <Glyph name={bookingChoices[c.id]} tone={c.id === "weight-loss" ? "dawn" : c.id === "unsure" ? "mist" : "lume"} size={52} draw={false} />
                    <span className={styles.choiceCopy}>
                      <span className={styles.choiceTitle}>{c.title}</span>
                      <span className={styles.choiceText}>{c.text}</span>
                    </span>
                    <span className={styles.choiceArrow} aria-hidden="true">
                      <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h2 id="booking-title" className={`heading ${styles.title}`}>Where should your care team <em>reach</em> you?</h2>
            <p className={styles.lede}>
              The phone number, payment, OTP and detail steps are the next build. This sheet is the shell they will live in.
            </p>
            <button type="button" className={styles.back} onClick={() => setProgram(null)}>Change program</button>
          </>
        )}
        <p className={styles.foot}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="3" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
          Private. Nothing is shared without your yes.
        </p>
      </div>
    </dialog>
  );
}
