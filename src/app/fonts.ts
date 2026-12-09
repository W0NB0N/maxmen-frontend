import localFont from "next/font/local";

// Self-hosted brand faces (SIL OFL), copied from the design system. next/font preloads them and
// generates metric-matched fallbacks, so swapping fonts doesn't shift the layout (CLS).
export const display = localFont({
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const sans = localFont({
  src: [
    { path: "../fonts/HostGrotesk-Variable.woff2", weight: "300 800", style: "normal" },
    { path: "../fonts/HostGrotesk-Italic-Variable.woff2", weight: "300 800", style: "italic" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});
