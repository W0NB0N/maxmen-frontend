"use client";
// The booking bar (every device): shortly after the page settles, the maxmen mark rises at
// the foot of the screen in a glass circle, then slides left while the glass stretches into a pill,
// revealing the offer and the one Ember button. It folds back into the mark and sinks when it steps
// aside whenever another booking button is on screen, and while the booking sheet is open.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BookButton } from "@/components/booking/BookButton";
import { useBooking } from "@/components/booking/BookingProvider";
import { useSurfaceUnder } from "@/lib/surface";
import { MARK_PATH } from "@/components/brand/paths";
import { site } from "@/content/site";
import styles from "./MobileBookBar.module.css";

export function MobileBookBar() {
  // The hero carries no button: the bar is the booking control from the first screen. It rises
  // a moment after the page has settled (after the preloader on a first visit).
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    let t = 0;
    const go = () => { t = window.setTimeout(() => setShown(true), 900); };
    if (!html.classList.contains("intro")) { go(); return () => window.clearTimeout(t); }
    const mo = new MutationObserver(() => { if (!html.classList.contains("intro")) { mo.disconnect(); go(); } });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => { mo.disconnect(); window.clearTimeout(t); };
  }, []);
  // Light or dark glass, from what is under the bar (left, middle, right).
  const bar = useRef<HTMLDivElement>(null);
  const dark = useSurfaceUnder(bar, (r) => {
    // Read where the bar rests, not where it is mid-rise: take off its current slide (translate y).
    const tr = bar.current ? getComputedStyle(bar.current).translate.split(" ") : [];
    const slide = tr.length > 1 ? parseFloat(tr[1]) || 0 : 0;
    const y = r.top - slide + r.height / 2;
    return [[r.left + 30, y], [r.left + r.width / 2, y], [r.right - 30, y]];
  }) === "dark";
  const { isOpen } = useBooking();
  // Shown whenever no other booking button is on screen, hidden while one is (one primary per
  // view). Every pill button carries [data-btn]; those in the bar, the nav and dialogs don't count,
  // nor does one that is hidden (a scene can keep its button invisible until it clears in).
  const [atEnd, setAtEnd] = useState(false);
  const pathname = usePathname(); // each page brings its own buttons: scan again
  useEffect(() => {
    const seen = new Set<Element>();
    let raf = 0;
    const check = () => {
      raf = 0;
      const any = [...seen].some((el) => getComputedStyle(el).visibility !== "hidden" && el.getClientRects().length > 0);
      setAtEnd(any);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      schedule();
    }, { threshold: 0.5 });
    // Watch every page button once; drop ones that have left the page.
    const watched = new Set<Element>();
    const scan = () => {
      watched.forEach((el) => { if (!el.isConnected) { io.unobserve(el); watched.delete(el); seen.delete(el); } });
      document.querySelectorAll("[data-btn]").forEach((el) => {
        if (watched.has(el) || bar.current?.contains(el) || el.closest('header, [role="dialog"], [aria-modal="true"]')) return;
        watched.add(el); io.observe(el);
      });
    };
    scan();
    const t = window.setTimeout(scan, 2500); // late scenes
    // Buttons that appear later (a result's "Book" button, a step that opens) join the watch list.
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = window.setTimeout(() => { pending = 0; scan(); schedule(); }, 120); // schedule: a removed button no longer counts
    });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); window.clearTimeout(t); window.clearTimeout(pending); window.removeEventListener("scroll", schedule); cancelAnimationFrame(raf); };
  }, [pathname]);
  // Dock: once the footer's disclaimer comes up to the bar, the bar stops a little above it, in the
  // free space under the link columns, and scrolls up with the footer, so it never covers the legal
  // text. The footer's own layout is untouched.
  useEffect(() => {
    let raf = 0;
    const place = () => {
      raf = 0;
      const el = bar.current;
      const dock = document.querySelector<HTMLElement>("[data-bar-dock]");
      if (!el) return;
      let y = 0;
      // Only in the wide footer (from 900 px), where the space under the link columns is free; on
      // phones the columns fill the width, and the bar's own place below "Back to top" is clear.
      if (dock && window.innerWidth >= 900) {
        const top = dock.getBoundingClientRect().top - 22; // the bar's bottom, just above the rule
        const natural = window.innerHeight - parseFloat(getComputedStyle(el).bottom || "12");
        y = Math.min(0, top - natural);
      }
      el.style.setProperty("--dock", `${Math.round(y)}px`);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(place); };
    place();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(raf); };
  }, []);
  // Read what's under the bar again once it rises and after each page change: on a first load the
  // preloader covers the page when the first check runs, and nothing scrolls afterwards to correct it.
  // Check again on each page once the preloader and the page's own entrance have cleared (nothing
  // scrolls on arrival to trigger it).
  useEffect(() => {
    const ping = () => dispatchEvent(new Event("mm:surface"));
    const ts = [0, 300, 800, 1500, 2500].map((ms) => window.setTimeout(ping, ms));
    return () => ts.forEach((x) => window.clearTimeout(x));
  }, [pathname]);
  useEffect(() => { if (shown) dispatchEvent(new Event("mm:surface")); }, [shown]);
  const visible = shown && !isOpen && !atEnd;
  return (
    <div ref={bar} className={styles.bar} data-dark={dark || undefined} data-visible={visible || undefined} aria-hidden={!visible} inert={!visible ? true : undefined}>
      <span className={styles.glass} aria-hidden="true" />
      <div className={styles.offer}>
        <span className={styles.tile} aria-hidden="true"><svg viewBox="0 0 172 148"><path d={MARK_PATH} /></svg></span>
        <p className={styles.price}>
          <span className={styles.amount}><s>{site.offer.was}</s> {site.offer.now} <span>· 30 min</span></span>
          <span className={styles.detail}>{site.offer.note}</span>
        </p>
      </div>
      <BookButton size="sm" className={styles.btn}>
        <span className={styles.long}>{site.cta.label}</span>
        <span className={styles.short}>{site.cta.short}</span>
      </BookButton>
    </div>
  );
}
