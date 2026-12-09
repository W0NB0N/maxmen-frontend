"use client";
// Curtains: a section marked data-curtain slides up over the one before it. The section before
// holds still (its last screen stays put, bottom on the screen's bottom) while the incoming one,
// with its ArchEdge, rises over it. Nothing is pinned with spacing, so the page gets no longer:
// the outgoing section is translated down by exactly the distance scrolled, for one screen, and
// ends hidden behind the incoming section. Off under reduced motion and without JS (the sections
// then simply follow one another, the arch overlapping the bottom of the one before).
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function Curtains() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // A section that ScrollTrigger pins sits inside a pin-spacer: step out to the box in the flow.
      const box = (el: HTMLElement) => (el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el);
      const pairs = Array.from(document.querySelectorAll<HTMLElement>("[data-curtain]"))
        .map((inc) => ({ inc: box(inc), out: box(inc).previousElementSibling as HTMLElement | null }))
        .filter((p): p is { inc: HTMLElement; out: HTMLElement } => !!p.out);
      // At rest the held section carries no transform at all: even translate(0) would turn it into
      // the containing block of anything fixed or pinned inside it.
      const hold = (out: HTMLElement, y: number) => { out.style.transform = y > 0.5 ? `translate3d(0, ${y.toFixed(1)}px, 0)` : ""; };
      const reset = () => pairs.forEach(({ out }) => hold(out, 0));
      ScrollTrigger.addEventListener("refreshInit", reset);
      const triggers = pairs.map(({ inc, out }) => ScrollTrigger.create({
        trigger: inc, start: "top bottom", end: "top top",
        onUpdate: (self) => hold(out, self.progress * window.innerHeight),
        onLeave: () => hold(out, window.innerHeight),
        onLeaveBack: () => hold(out, 0),
      }));
      // A refresh measures with the holds cleared, and won't fire onUpdate if progress is unchanged:
      // put each hold back from its trigger's progress.
      const restore = () => triggers.forEach((t, i) => hold(pairs[i].out, t.progress * window.innerHeight));
      ScrollTrigger.addEventListener("refresh", restore);
      ScrollTrigger.refresh();
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", reset);
        ScrollTrigger.removeEventListener("refresh", restore);
        triggers.forEach((t) => t.kill());
        reset();
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
