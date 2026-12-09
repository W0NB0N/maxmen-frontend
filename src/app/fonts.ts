import {
  Archivo, Bricolage_Grotesque, Calistoga, Caprasimo, Fraunces, Funnel_Display, Gabarito, Geist, Gloock,
  Hanken_Grotesk, Syne, Unbounded, Young_Serif,
} from "next/font/google";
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

// Accent (secondary) face candidates, for review with the accent picker (components/dev/AccentSwitch).
// Two families: characterful serifs (soft, a little wonky, personal: Fraunces and its kin) and bold
// display sans (Bricolage and its kin). None preloads; the browser fetches only the one in use.
// Remove the unused ones once one is chosen. (next/font needs literal options in each call.)
export const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], axes: ["SOFT", "WONK", "opsz"], variable: "--font-fraunces" });
export const youngSerif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-young" });
export const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-gloock" });
export const caprasimo = Caprasimo({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-caprasimo" });
export const calistoga = Calistoga({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-calistoga" });
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-bricolage" });
export const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-syne" });
export const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-unbounded" });
export const gabarito = Gabarito({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-gabarito" });
export const funnel = Funnel_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-funnel" });

export const fontClasses = [
  geist.variable, archivo.variable, hanken.variable, host.variable,
  fraunces.variable, youngSerif.variable, gloock.variable, caprasimo.variable, calistoga.variable,
  bricolage.variable, syne.variable, unbounded.variable, gabarito.variable, funnel.variable,
].join(" ");
