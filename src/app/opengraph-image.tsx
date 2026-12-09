import { ImageResponse } from "next/og";
import { MARK_PATH } from "@/components/brand/paths";

// Share image. Privacy-safe: no condition, no photo of a person, only the brand and its promise.
export const alt = "maxmen · Men's health, privately";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, color: "#F5F7F5",
          backgroundColor: "#0A1F22",
          backgroundImage: "radial-gradient(circle at 78% 22%, #1d6a66 0%, rgba(20,62,66,0.4) 35%, #0A1F22 70%)",
        }}
      >
        <svg width="96" height="83" viewBox="0 0 172 148"><path d={MARK_PATH} fill="#8EE6CF" /></svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -3 }}>Feel like yourself again.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "rgba(245,247,245,0.75)" }}>Private, doctor-led care for men in India.</div>
        </div>
      </div>
    ),
    size,
  );
}
