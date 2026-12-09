import { LOCKUP_VIEWBOX, MARK_PATH, WORDMARK_PATH } from "./paths";

// The two supplied lockup colourways. Ink: Teal mark + Ink wordmark (light grounds).
// Bone: Lume mark + Bone wordmark (Petrol, Ink and dark photography).
const tones = {
  ink: { mark: "#0B6E68", word: "#0E2A2D" },
  bone: { mark: "#8EE6CF", word: "#F4EFE6" },
} as const;

type Props = { tone?: keyof typeof tones; className?: string; title?: string };

/** The maxmen horizontal lockup, inlined from the supplied SVG (min. 96 px wide). */
export function Logo({ tone = "ink", className, title = "maxmen" }: Props) {
  const c = tones[tone];
  return (
    <svg viewBox={LOCKUP_VIEWBOX} className={className} role="img" aria-label={title} focusable="false">
      <path fill={c.mark} d={MARK_PATH} />
      <path fill={c.word} d={WORDMARK_PATH} />
    </svg>
  );
}
