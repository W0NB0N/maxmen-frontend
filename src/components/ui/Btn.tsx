import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import styles from "./Button.module.css";

export type BtnVariant = "primary" | "lume" | "ink" | "glass" | "ghost" | "ghostLight";
type Common = {
  children: ReactNode;
  variant?: BtnVariant | "secondary" | "light";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  chip?: boolean;
  magnetic?: boolean;
  className?: string;
};

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/** Class list for the pill button, for markup that can't use <Btn> (e.g. HTML strings). */
export function btnClass({ variant = "primary", size = "md", block, chip = true, className }: Omit<Common, "children" | "magnetic">) {
  return [styles.btn, styles[variant], size !== "md" && styles[size], block && styles.block, !chip && styles.noChip, className]
    .filter(Boolean).join(" ");
}

/** The inner markup every pill shares: flood, label, arrow chip (two arrows for the travel). */
export function BtnInner({ children, chip = true }: { children: ReactNode; chip?: boolean }) {
  return (
    <>
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
      {chip && <span className={styles.chip} aria-hidden="true"><Arrow /><Arrow /></span>}
    </>
  );
}

type ButtonProps = Common & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = Common & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;

/** Pill button or link. Primary = Ember booking CTA; lume on dark; ink, glass, ghost for the rest. */
export function Btn(props: ButtonProps | LinkProps) {
  const { children, variant, size, block, chip = true, magnetic, className, ...rest } = props;
  const cls = btnClass({ variant, size, block, chip, className });
  const data = { "data-btn": "", ...(magnetic ? { "data-magnetic": "" } : {}) };
  if ("href" in rest && rest.href !== undefined) {
    return <a className={cls} {...data} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}><BtnInner chip={chip}>{children}</BtnInner></a>;
  }
  return (
    <button type="button" className={cls} {...data} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      <BtnInner chip={chip}>{children}</BtnInner>
    </button>
  );
}

export { styles as btnStyles };
