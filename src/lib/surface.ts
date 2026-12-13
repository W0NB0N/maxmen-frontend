"use client";
// What is on screen under a fixed element (nav, booking bar): light or dark. Dark areas are marked
// with data-theme="night" (dark sections) or data-surface="dark" (photo panels, dark cards).
// Sampled with elementsFromPoint on scroll/resize (once per frame at most), skipping the element
// itself; the majority of the probe points wins.
import { useEffect, useState, type RefObject } from "react";

// The nearest marker wins, so a light area inside a dark one (data-surface="light") reads as light.
const MARK = '[data-theme="night"], [data-surface]';
export type Surface = "light" | "dark";

function surfaceAt(x: number, y: number, self: Element | null): Surface {
  for (const e of document.elementsFromPoint(x, y)) {
    if (self?.contains(e) || e.closest("dialog")) continue;
    const m = e.closest(MARK);
    return m && m.getAttribute("data-surface") !== "light" ? "dark" : "light";
  }
  return "light";
}

/** Probe points in viewport coordinates, from the element's own box. */
type Probe = (r: DOMRect) => [number, number][];

export function useSurfaceUnder(ref: RefObject<HTMLElement | null>, probe: Probe): Surface {
  const [surface, setSurface] = useState<Surface>("light");
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      // During the program-page intro the hero photo is scaled over everything, nav included: what
      // is "under" the bar is the intro, not the page. Stay light; the intro fires mm:surface when
      // it clears, and the real surface is read then.
      if (document.documentElement.classList.contains("pi-intro")) { setSurface("light"); return; }
      const pts = probe(el.getBoundingClientRect());
      const dark = pts.filter(([x, y]) => surfaceAt(x, y, el) === "dark").length;
      setSurface(dark * 2 > pts.length ? "dark" : "light");
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("mm:surface", schedule); // a scene changed colour without the page moving
    // Layout settles after hydration and pinned scenes: check again shortly.
    const t = window.setTimeout(schedule, 800);
    schedule();
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      removeEventListener("mm:surface", schedule);
      window.clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
    // probe is a stable inline function by convention; ref is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return surface;
}
