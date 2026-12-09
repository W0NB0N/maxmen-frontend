import Image from "next/image";
import styles from "./FogImage.module.css";

// A photograph in mist: the sharp image, a pre-blurred copy of itself masked over the edges (built
// by scripts/build-fog.mjs, ~1.5 KB each, no live blur), and film grain on top. Inside a parent with
// data-fog-host, hovering or focusing the parent lifts the fog. Use `fog` to pick where the mist sits.
export type FogShape = "edges" | "bottom" | "left" | "right" | "top" | "veil" | "heavy" | "custom";

export const fogSrc = (src: string) =>
  `/photos/fog/${src.replace(/^\/photos\//, "").replace(/\.[^.]+$/, "").split("/").join("-")}.webp`;

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  position?: string;
  fog?: FogShape;
  priority?: boolean;
  quality?: number;
  className?: string;
  imgClassName?: string;
  parallax?: number;
  /** id on the sharp <img> (the preloader waits for #hero-img). */
  imgId?: string;
};

export function FogImage({ src, alt, width, height, sizes, position = "50% 50%", fog = "edges", priority, quality = 78, className, imgClassName, parallax, imgId }: Props) {
  const pos = { objectPosition: position } as const;
  return (
    <div className={[styles.frame, className].filter(Boolean).join(" ")} data-fog={fog}>
      <div className={styles.move} {...(parallax ? { "data-parallax": String(parallax) } : {})}>
        <Image
          id={imgId}
          src={src} alt={alt} width={width} height={height} sizes={sizes} quality={quality}
          priority={priority} className={[styles.img, imgClassName].filter(Boolean).join(" ")} style={pos}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fogSrc(src)} alt="" aria-hidden="true" className={styles.fog} style={pos} decoding="async" loading={priority ? "eager" : "lazy"} />
      </div>
      <span className={styles.grain} aria-hidden="true" />
    </div>
  );
}
