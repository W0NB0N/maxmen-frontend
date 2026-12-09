"use client";
// One place to register GSAP plugins and the brand ease. Import gsap from here, never from "gsap"
// directly, so every animation shares one ticker and one easing vocabulary.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  // Brand ease: cubic-bezier(0.2, 0.7, 0.2, 1). "Fast start, gentle settle."
  CustomEase.create("brand", "0.2,0.7,0.2,1");
  gsap.defaults({ ease: "brand", duration: 0.4 });
  registered = true;
}

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Brand durations in seconds. */
export const dur = { micro: 0.16, standard: 0.24, entrance: 0.4, progress: 0.6 } as const;

export { gsap, ScrollTrigger, useGSAP };
