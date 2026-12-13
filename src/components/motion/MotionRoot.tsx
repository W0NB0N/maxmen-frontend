"use client";
// The page's motion controller, mounted once at the end of <body>. Everything runs on GSAP's ticker
// (one clock): smooth scroll, the light fields, parallax and the button pointer state.
//
// - Lenis smooth scroll: desktop with a fine pointer only, never under reduced motion.
// - "Clear" reveals: [data-reveal] and [data-lines] get data-in as they enter (CSS does the motion).
// - Light fields (.field): drift toward the lagged pointer while on screen, with a slow idle breath;
//   on touch they breathe only; under reduced motion they stay still.
// - Parallax: [data-parallax="0.12"] moves an element by ±12% of its height across its scroll range.
// - Buttons ([data-btn]): the fill floods from the pointer's entry point; a light magnetic pull.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

export function MotionRoot() {
  // Set up again on every page: moving between pages in the app keeps this component mounted, and
  // the new page's reveals, fields and parallax layers have to be found and observed.
  const pathname = usePathname();
  useEffect(() => {
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    /* Reveals ------------------------------------------------------------ */
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.in = "";
        io.unobserve(e.target);
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const scan = () => document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in]), [data-lines]:not([data-in])").forEach((el) => io.observe(el));
    scan();
    addEventListener("mm:rescan", scan);
    cleanups.push(() => { io.disconnect(); removeEventListener("mm:rescan", scan); });

    /* Smooth scroll ------------------------------------------------------ */
    if (fine && !reduce) {
      const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: -72 } });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); setLenis(null); });

      // Keyboard: Lenis owns the scroll position, so the browser's own "scroll focus into view" can be
      // overwritten mid-glide. After each focus move, if the target is still off screen, bring it in.
      // Sections with their own focus handling (the pinned lifeline) have already moved by then.
      let pending: gsap.core.Tween | null = null;
      const onFocus = (e: FocusEvent) => {
        const el = e.target as HTMLElement;
        if (!el || el === document.body || el.closest("dialog")) return;
        pending?.kill();
        pending = gsap.delayedCall(0.06, () => {
          const r = el.getBoundingClientRect();
          if (r.bottom > 72 && r.top < innerHeight - 24) return;
          lenis.scrollTo(el, { offset: -Math.round(innerHeight * 0.3), duration: 0.9 });
        });
      };
      addEventListener("focusin", onFocus);
      cleanups.push(() => { removeEventListener("focusin", onFocus); pending?.kill(); });
    }

    /* Light fields --------------------------------------------------------- */
    const visible = new Set<HTMLElement>();
    const fio = new IntersectionObserver((entries) => entries.forEach((e) => {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) visible.add(el); else visible.delete(el);
    }), { rootMargin: "10% 0px" });
    const scanFields = () => document.querySelectorAll<HTMLElement>(".field, [data-pointer]").forEach((f) => fio.observe(f));
    scanFields();
    addEventListener("mm:rescan", scanFields);
    cleanups.push(() => { fio.disconnect(); removeEventListener("mm:rescan", scanFields); });

    if (!reduce) {
      const aim = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        aim.x = (e.clientX / innerWidth) * 2 - 1;
        aim.y = (e.clientY / innerHeight) * 2 - 1;
      };
      if (fine) addEventListener("pointermove", onMove, { passive: true });
      const tick = (t: number) => {
        if (!visible.size) return;
        const k = 1 - Math.pow(0.955, gsap.ticker.deltaRatio());
        cur.x += (aim.x - cur.x) * k;
        cur.y += (aim.y - cur.y) * k;
        // Idle breath: a slow figure-eight so the light keeps moving while the visitor reads.
        const ix = Math.sin(t * 0.21) * 0.35, iy = Math.sin(t * 0.17 + 1.3) * 0.3;
        const fx = (cur.x + ix).toFixed(3), fy = (cur.y + iy).toFixed(3);
        visible.forEach((f) => { f.style.setProperty("--fx", fx); f.style.setProperty("--fy", fy); });
      };
      gsap.ticker.add(tick);
      cleanups.push(() => { gsap.ticker.remove(tick); removeEventListener("pointermove", onMove); });
    }

    /* Parallax ------------------------------------------------------------- */
    if (!reduce) {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const s = parseFloat(el.dataset.parallax || "0.1");
          gsap.fromTo(el, { yPercent: -s * 100 }, {
            yPercent: s * 100, ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      cleanups.push(() => ctx.revert());
    }

    /* Buttons -------------------------------------------------------------- */
    if (fine) {
      const enter = (e: PointerEvent) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>("[data-btn]");
        if (!b || b.contains(e.relatedTarget as Node)) return;
        const r = b.getBoundingClientRect();
        b.style.setProperty("--px", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        b.style.setProperty("--py", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      };
      const move = (e: PointerEvent) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>("[data-btn][data-magnetic]");
        if (!b || reduce) return;
        const r = b.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        b.style.setProperty("--mx", `${(dx * 6).toFixed(2)}px`);
        b.style.setProperty("--my", `${(dy * 5).toFixed(2)}px`);
      };
      const leave = (e: PointerEvent) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>("[data-btn]");
        if (!b || b.contains(e.relatedTarget as Node)) return;
        const r = b.getBoundingClientRect();
        b.style.setProperty("--px", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        b.style.setProperty("--py", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
        b.style.removeProperty("--mx"); b.style.removeProperty("--my");
      };
      document.addEventListener("pointerover", enter);
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerout", leave);
      cleanups.push(() => {
        document.removeEventListener("pointerover", enter);
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", leave);
      });
    }

    /* Layout settles after fonts and images: re-measure scroll scenes. */
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh, { once: true });
    html.dataset.motionReady = "";
    requestAnimationFrame(refresh);
    return () => { cleanups.forEach((f) => f()); removeEventListener("load", refresh); };
  }, [pathname]);
  return null;
}
