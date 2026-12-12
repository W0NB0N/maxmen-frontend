import { Funnel_Display, Geist } from "next/font/google";

// Type: Geist for everything, Funnel Display for the one accent word in each headline (and the
// accent lines). next/font self-hosts both at build time with metric-matched fallbacks, so nothing
// loads from Google at runtime and nothing shifts.
export const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

export const funnel = Funnel_Display({ subsets: ["latin"], display: "swap", variable: "--font-funnel" });

export const fontClasses = [geist.variable, funnel.variable].join(" ");
