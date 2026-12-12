"use client";
// Booking state for the whole page. Every CTA calls openBooking(program?) instead of navigating,
// so the URL never carries a condition and the flow can open over any section.
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Program } from "@/content/site";
import { BookingSheet } from "./BookingSheet";

type Ctx = {
  isOpen: boolean;
  program: Program | null;
  openBooking: (program?: Program) => void;
  closeBooking: () => void;
  setProgram: (p: Program | null) => void;
};

const BookingContext = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [program, setProgram] = useState<Program | null>(null);

  // On a program page every booking button opens with that program already chosen.
  const pathname = usePathname();
  const pageProgram: Program | null = pathname?.startsWith("/sexual-health") ? "sexual-health" : pathname?.startsWith("/weight-loss") ? "weight-loss" : null;
  const openBooking = useCallback((p?: Program) => {
    setProgram(p ?? pageProgram);
    setOpen(true);
  }, [pageProgram]);
  const closeBooking = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, program, openBooking, closeBooking, setProgram }),
    [isOpen, program, openBooking, closeBooking],
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingSheet />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
