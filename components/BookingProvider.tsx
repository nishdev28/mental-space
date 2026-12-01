"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { BookingSheet } from "./booking/BookingSheet";

type BookingContextValue = { openBooking: () => void };
const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <BookingContext.Provider value={{ openBooking: () => setOpen(true) }}>
      {children}
      <BookingSheet open={open} onClose={() => setOpen(false)} />
    </BookingContext.Provider>
  );
}
