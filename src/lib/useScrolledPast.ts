"use client";
import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * True once the bottom of the element with `id` has scrolled above `offset` px from the top of
 * the viewport. Read on GSAP's scroll clock (one clock for the whole page) and on every refresh,
 * so it stays right after a jump scroll, a late layout shift on a slow phone, or inside a framed
 * preview, where IntersectionObserver margins are ignored.
 */
export function useScrolledPast(id: string, offset = 0) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) { setPast(true); return; }
    const check = () => setPast(el.getBoundingClientRect().bottom < offset);
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: check, onRefresh: check });
    check();
    return () => st.kill();
  }, [id, offset]);
  return past;
}
