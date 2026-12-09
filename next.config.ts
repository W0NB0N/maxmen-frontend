import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// PREVIEW_EXPORT=1 builds a static copy into out/ for sharing a preview link. Production uses the
// normal server build (image optimisation and security headers need it).
const preview = process.env.PREVIEW_EXPORT === "1";

const config: NextConfig = {
  // Lets several dev servers run side by side on one checkout (NEXT_DIST_DIR=.next-a next dev -p 4501).
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  ...(preview ? { output: "export" as const, trailingSlash: true } : {}),
  reactStrictMode: true,
  // No floating dev badge over the page (it reads as a stray dot in the design).
  devIndicators: false,
  poweredByHeader: false,
  images: {
    unoptimized: preview,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 480, 640, 768, 1024, 1280, 1536],
  },
  ...(preview ? {} : { async headers() { return [{ source: "/(.*)", headers: securityHeaders }]; } }),
};

export default config;
