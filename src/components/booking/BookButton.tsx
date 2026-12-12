"use client";
import type { ReactNode } from "react";
import type { Program } from "@/content/site";
import { Btn, type BtnVariant } from "@/components/ui/Btn";
import { site } from "@/content/site";
import { useBooking } from "./BookingProvider";

type Props = {
  children: ReactNode;
  program?: Program;
  variant?: BtnVariant | "secondary" | "light";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  className?: string;
  id?: string;
  arrow?: boolean;
  magnetic?: boolean;
  /** In-section CTA: on phones a rectangle with the price inside (see Btn). */
  priced?: boolean;
};

/** Every booking CTA. Opens the overlay flow; never navigates, so no URL carries a condition. */
export function BookButton({ children, program, variant = "primary", size = "md", block, className, id, arrow = true, magnetic, priced }: Props) {
  const { openBooking } = useBooking();
  return (
    <Btn
      id={id}
      variant={variant}
      size={size}
      block={block}
      chip={arrow}
      magnetic={magnetic ?? size === "lg"}
      className={className}
      priced={priced}
      short={priced ? site.cta.short : undefined}
      onClick={() => openBooking(program)}
      aria-haspopup="dialog"
    >
      {children}
    </Btn>
  );
}
