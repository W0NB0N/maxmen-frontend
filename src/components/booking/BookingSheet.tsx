"use client";
// The booking overlay shell: a tall sheet on phones, a centred panel on larger screens, holding
// the onboarding conversation (Onboarding.tsx).
// - Native <dialog> with showModal(): focus trap, Escape to close, inert page behind.
// - The Android back gesture closes it: opening pushes a history entry, popstate closes.
// - While Razorpay's window is open the dialog steps out of modal mode, because a modal dialog
//   sits in the top layer above (and makes inert) everything else, Razorpay's iframe included.
import { useCallback, useEffect, useRef, useState } from "react";
import { useBooking } from "./BookingProvider";
import { Onboarding } from "./Onboarding";
import styles from "./BookingSheet.module.css";
import { lockScroll, unlockScroll } from "@/lib/scroll";

export function BookingSheet() {
  const { isOpen, closeBooking } = useBooking();
  const ref = useRef<HTMLDialogElement>(null);
  const pushed = useRef(false);
  const [progress, setProgress] = useState({ label: "", fraction: 0 });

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

  const setModal = useCallback((modal: boolean) => {
    const d = ref.current;
    if (!d || !d.open) return;
    const isModal = d.matches(":modal");
    if (modal === isModal) return;
    d.close();
    if (modal) d.showModal();
    else d.show();
  }, []);

  const onProgress = useCallback((label: string, fraction: number) => setProgress({ label, fraction }), []);

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby="booking-title"
      onCancel={(e) => { e.preventDefault(); closeBooking(); }}
      onClick={(e) => { if (e.target === ref.current) closeBooking(); }}
    >
      <div className={styles.panel}>
        <span className={`${styles.light} ${styles.lightA}`} aria-hidden="true" />
        <span className={`${styles.light} ${styles.lightB}`} aria-hidden="true" />
        <div className={styles.grip} aria-hidden="true" />
        <header className={styles.head}>
          <h2 id="booking-title" className={styles.brand}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="3" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
            Private consultation
          </h2>
          <p className={styles.step} aria-live="polite">{progress.label}</p>
          <button type="button" className={styles.close} onClick={closeBooking} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7 7 17M7 7l10 10" /></svg>
          </button>
        </header>
        <div className={styles.progress} aria-hidden="true"><span style={{ transform: `scaleX(${progress.fraction})` }} /></div>
        <Onboarding open={isOpen} onClose={closeBooking} setModal={setModal} onProgress={onProgress} />
        <p className={styles.foot}>Handled privately. Nothing is shared without your yes.</p>
      </div>
    </dialog>
  );
}
