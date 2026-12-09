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
      document.documentElement.classList.add("curtains");
      ScrollTrigger.addEventListener("refreshInit", reset);
      // Each incoming section sits one arch height below the one before (its margin-top); its arch
      // fills that gap. The hold runs from the moment the arch's top meets the screen's bottom (the
      // screen before is whole) until the section's top reaches the screen's top.
      const gap = (el: HTMLElement) => parseFloat(getComputedStyle(el).marginTop) || 0;
      const span = (inc: HTMLElement) => window.innerHeight + gap(inc);
      const triggers = pairs.map(({ inc, out }) => ScrollTrigger.create({
        trigger: inc, start: () => `top bottom+=${gap(inc)}`, end: "top top",
        onUpdate: (self) => hold(out, self.progress * span(inc)),
        onLeave: () => hold(out, span(inc)),
        onLeaveBack: () => hold(out, 0),
      }));
      // A refresh measures with the holds cleared, and won't fire onUpdate if progress is unchanged:
      // put each hold back from its trigger's progress.
      const restore = () => triggers.forEach((t, i) => hold(pairs[i].out, t.progress * span(pairs[i].inc)));
      ScrollTrigger.addEventListener("refresh", restore);
      // The arch: each incoming section's ArchEdge folds up into its top as it rises (ohimark's
      // gradient reveal), from the moment it enters until its top is 8% from the screen's top.
      const arches = pairs.map(({ inc }) => {
        const edge = inc.querySelector<HTMLElement>("[data-arch]");
        const sec = edge?.parentElement;
        if (!edge || !sec) return null;
        return gsap.fromTo(edge, { scaleY: 1 }, {
          scaleY: 0, ease: "power1.in",
          scrollTrigger: { trigger: sec, start: "top bottom", end: "top 8%", scrub: 0.4, invalidateOnRefresh: true },
        });
      });
      ScrollTrigger.refresh();
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", reset);
        ScrollTrigger.removeEventListener("refresh", restore);
        triggers.forEach((t) => t.kill());
        arches.forEach((a) => { a?.scrollTrigger?.kill(); a?.kill(); });
        reset();
        document.documentElement.classList.remove("curtains");
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
