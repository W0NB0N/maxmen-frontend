"use client";
// The program-page intro: the overlay that carries the maxmen mark over the full-screen hero photo.
// The sequence itself lives in the head script (Intro.tsx, window.__mmPI) so a hard load starts it
// before first paint; this component starts it again on client navigation and stops it if the
// visitor leaves mid-way. Place it right after <Hero> on /sexual-health and /weight-loss.
import { useLayoutEffect, useRef } from "react";
import { DrawnMark, type DrawnMarkClasses } from "./DrawnMark";
import styles from "./ProgramIntro.module.css";

type W = Window & {
  __mmPI?: () => void;
  __mmPIStop?: (() => void) | null;
  __mmPIBoot?: boolean;
  __mmPIPending?: { id: number; t: number } | null;
};

export function ProgramIntro() {
  const id = useRef(Math.random());
  useLayoutEffect(() => {
    const w = window as W;
    const pending = w.__mmPIPending;
    if (pending) {
      clearTimeout(pending.t);
      w.__mmPIPending = null;
      // The same instance remounting (React strict mode in development): keep the running intro.
      if (pending.id === id.current) return stopLater;
      w.__mmPIStop?.(); // the previous page's intro
    }
    if (w.__mmPIBoot) w.__mmPIBoot = false; // a hard load: the head script already started it
    else w.__mmPI?.();
    return stopLater;
    function stopLater() {
      w.__mmPIPending = { id: id.current, t: window.setTimeout(() => { w.__mmPIPending = null; w.__mmPIStop?.(); }, 0) };
    }
  }, []);

  return (
    <div id="pi-intro" className={styles.intro} aria-hidden="true">
      <span className={styles.center}>
        <DrawnMark c={styles as unknown as DrawnMarkClasses} viewBox="-6 -8 184 164" />
      </span>
    </div>
  );
}
