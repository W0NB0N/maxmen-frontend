"use client";
// One handle on the page scroller. Lenis runs only on desktop with a fine pointer (touch devices
// keep native momentum scrolling); everything else falls back to the native page.
import type Lenis from "lenis";

let lenis: Lenis | null = null;
let locks = 0;

export const setLenis = (l: Lenis | null) => { lenis = l; };
export const getLenis = () => lenis;

/** Freeze page scroll under an overlay (drawer, booking sheet). Nested calls are counted. */
export function lockScroll() {
  locks++;
  if (locks > 1) return;
  if (lenis) lenis.stop();
  document.documentElement.style.overflow = "hidden";
}
export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  if (lenis) lenis.start();
  document.documentElement.style.overflow = "";
}

/** Scroll to an in-page target through whichever scroller is active. */
export function scrollToTarget(target: string | HTMLElement, offset = -72) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? "auto" : "smooth" });
  }
}
