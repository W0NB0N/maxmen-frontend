"use client";
// Reeded glass for a bento tile (or any box): fills its positioned parent, behind the content.
// WebGL draws the fluted optics (see reededOptics.ts); it only animates while on screen, and holds
// one still frame under reduced motion. Without WebGL the CSS fallback shows the same lights
// behind flat ribs. Usage, inside a tile (a figure behind pale glass, clear on the left):
//   <ReededGlass light base="#F1F2EE" ramp={[0.3, 0.8]} smear={0.05}
//     figure={{ x: 0.86, y: 0.16, size: 0.085, top: "#D9773A", bottom: "#6E2E12", soft: 1.3 }} />
import { useEffect, useRef } from "react";
import { mountReededGlass, type ReedLight, type ReedOptions } from "./reededOptics";
import s from "./ReededGlass.module.css";

type Props = ReedOptions & { className?: string };
const NONE: ReedLight[] = [];

export function ReededGlass({
  lights = NONE, figure = null, base = "#0E2A2D", light = false, rib = 18, focus = 0,
  ramp = [0, 0], smear = 0.03, grain = light ? 0.03 : 0.06, pull = 0.04, className,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const opts = { lights, figure, base, light, rib, focus, ramp, smear, grain, pull };
  const live = useRef<ReturnType<typeof mountReededGlass>>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const glass = mountReededGlass(canvas, opts);
    if (!glass) return;
    live.current = glass;
    canvas.dataset.on = "";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = canvas.parentElement!.parentElement ?? canvas.parentElement!; // the tile, not the glass layer
    let raf = 0, visible = false;
    const t0 = performance.now();
    const loop = () => { glass.draw((performance.now() - t0) / 1000); raf = requestAnimationFrame(loop); };
    const start = () => { if (!raf && visible && !reduce && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { glass.resize(); glass.draw(reduce ? 0 : (performance.now() - t0) / 1000); });
    ro.observe(canvas);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      glass.point({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
    };
    const leave = () => glass.point(null);
    if (!reduce) { host.addEventListener("pointermove", move, { passive: true }); host.addEventListener("pointerleave", leave); }
    glass.draw(0);

    return () => {
      stop(); io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", vis);
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave);
      glass.destroy(); live.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Later prop changes (lights, focus...) go straight to the running canvas.
  useEffect(() => { live.current?.setOptions(opts); });

  const fallback = {
    "--base": base, "--rib": `${rib}px`,
    "--rib-c": light ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.28)",
    "--lights": [
      ...lights.map((l) => `radial-gradient(${l.r * 160}% ${l.r * 120}% at ${l.x * 100}% ${l.y * 100}%, ${l.color}, transparent 60%)`),
      ...(figure ? [`radial-gradient(${figure.size * 300}% ${figure.size * 900}% at ${figure.x * 100}% ${(figure.y + figure.size * 4) * 100}%, ${figure.bottom}, ${figure.top} 40%, transparent 70%)`] : []),
      "none",
    ].join(", "),
  } as React.CSSProperties;

  return (
    <span className={`${s.reed} ${className ?? ""}`} style={fallback} aria-hidden="true">
      <canvas ref={ref} className={s.canvas} />
    </span>
  );
}
