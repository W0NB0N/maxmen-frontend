"use client";
// The booking bar (every device): shortly after the page settles, the maxmen mark rises at
// the foot of the screen in a glass circle, then slides left while the glass stretches into a pill,
// revealing the offer and the one Ember button. It folds back into the mark and sinks when it steps
// aside (sections with their own booking button, or while the booking sheet is open).
import { useEffect, useRef, useState } from "react";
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
    const y = r.top + r.height / 2;
    return [[r.left + 30, y], [r.left + r.width / 2, y], [r.right - 30, y]];
  }) === "dark";
  const { isOpen } = useBooking();
  // One primary button per view: step aside while the closing card (which has its own) is on screen.
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    // Sections that carry their own booking button.
    const own = ["statement", "start", "connected", "experts", "faq"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAtEnd(seen.size > 0);
    }, { threshold: 0.01 });
    own.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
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
