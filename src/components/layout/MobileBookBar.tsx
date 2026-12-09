"use client";
// The booking bar (every device, after Voy): once the hero's button has scrolled away, a glass bar
// rises at the bottom with the offer on the left and the one Ember button on the right. It steps
// aside while the booking sheet is open.
import { useEffect, useState } from "react";
import { BookButton } from "@/components/booking/BookButton";
import { useBooking } from "@/components/booking/BookingProvider";
import { useScrolledPast } from "@/lib/useScrolledPast";
import { MARK_PATH } from "@/components/brand/paths";
import { site } from "@/content/site";
import styles from "./MobileBookBar.module.css";

export function MobileBookBar() {
  const shown = useScrolledPast("hero-cta");
  const { isOpen } = useBooking();
  // One primary button per view: step aside while the closing card (which has its own) is on screen.
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    // Sections that carry their own booking button.
    const own = ["start", "connected", "experts"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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
    <div className={styles.bar} data-visible={visible || undefined} aria-hidden={!visible} inert={!visible ? true : undefined}>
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
