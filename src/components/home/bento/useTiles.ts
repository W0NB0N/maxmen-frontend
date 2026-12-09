"use client";
// Pointer life for the bento tiles. Fine pointer: each tile tilts toward the cursor (max ~4 deg on
// small tiles, less on big ones, smoothed with gsap.quickTo on the shared ticker) and receives
// --mx/--my (sheen position, %) and --px/--py (-1..1, orb drift). Touch: no hover dependence; each
// tile gets data-live once it is well into view, so its object plays once. Every tile gets data-seen
// as it enters (object entrances). Reduced motion: nothing moves; CSS shows the final states.
import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

export function useTiles(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tiles = Array.from(root.querySelectorAll<HTMLElement>("[data-tile]"));
    const timers: number[] = [];
    const offs: (() => void)[] = [];

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target as HTMLElement;
        t.dataset.seen = "";
        if (!fine && !reduce) {
          timers.push(window.setTimeout(() => { t.dataset.live = ""; }, Number(t.dataset.liveDelay || 600)));
        }
        io.unobserve(t);
      }),
      { threshold: 0.4 },
    );
    tiles.forEach((t) => io.observe(t));

    if (fine && !reduce) {
      tiles.forEach((t) => {
        const cell = t.parentElement ?? t;
        gsap.set(t, { transformPerspective: 1100 });
        const rx = gsap.quickTo(t, "rotationX", { duration: 0.9, ease: "power3.out" });
        const ry = gsap.quickTo(t, "rotationY", { duration: 0.9, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const r = cell.getBoundingClientRect();
          const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
          const max = Math.max(1.6, Math.min(4, 4 * (380 / Math.max(r.width, r.height))));
          t.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
          t.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
          t.style.setProperty("--px", (x * 2 - 1).toFixed(3));
          t.style.setProperty("--py", (y * 2 - 1).toFixed(3));
          ry((x - 0.5) * 2 * max);
          rx(-(y - 0.5) * 2 * max);
        };
        const leave = () => {
          rx(0); ry(0);
          t.style.setProperty("--px", "0");
          t.style.setProperty("--py", "0");
        };
        t.addEventListener("pointermove", move, { passive: true });
        t.addEventListener("pointerleave", leave);
        offs.push(() => { t.removeEventListener("pointermove", move); t.removeEventListener("pointerleave", leave); });
      });
    }

    return () => {
      io.disconnect();
      timers.forEach((id) => clearTimeout(id));
      offs.forEach((f) => f());
      gsap.set(tiles, { clearProps: "transform" });
    };
  }, [ref]);
}
