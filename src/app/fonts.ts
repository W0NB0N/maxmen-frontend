import { Archivo, Geist, Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";

// Type. Three candidate systems, all sans (no decorative serif), switchable for review with
// ?font=swiss|expanded|humanist (see FontSwitch). next/font self-hosts every face at build time and
// generates metric-matched fallbacks, so nothing loads from Google at runtime and nothing shifts.
// Only the faces a variant actually uses are downloaded by the browser; only the default preloads.
//
// swiss (default)  Geist throughout. Clinical, quiet, precise; the accent word steps up in weight.
// expanded         Archivo, widened, for headlines; its true italic for the accent. Host Grotesk body.
// humanist         Hanken Grotesk throughout; warmer; its italic for the accent.

export const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
  preload: false,
});

export const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-hanken",
  display: "swap",
  preload: false,
});

// Host Grotesk stays as the body face of the expanded variant.
export const host = localFont({
  src: [
    { path: "../fonts/HostGrotesk-Variable.woff2", weight: "300 800", style: "normal" },
    { path: "../fonts/HostGrotesk-Italic-Variable.woff2", weight: "300 800", style: "italic" },
  ],
  variable: "--font-host",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

export const fontClasses = [geist.variable, archivo.variable, hanken.variable, host.variable].join(" ");
