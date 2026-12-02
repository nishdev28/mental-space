"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { BookingSheet } from "./booking/BookingSheet";
import { AssessmentFlow } from "./assessment/AssessmentFlow";
import type { AssessmentAnswers } from "@/lib/assessments";

type BookingContextValue = { openBooking: (answers?: AssessmentAnswers) => void; openAssessment: () => void };
const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState<AssessmentAnswers | undefined>();
  return (
    <BookingContext.Provider value={{ openBooking: (answers) => { setAssessmentAnswers(answers); setOpen(true); }, openAssessment: () => setAssessmentOpen(true) }}>
      {children}
      <BookingSheet open={open} assessmentAnswers={assessmentAnswers} onClose={() => { setOpen(false); setAssessmentAnswers(undefined); }} />
      <AssessmentFlow open={assessmentOpen} onClose={() => setAssessmentOpen(false)} onBook={(answers) => { setAssessmentOpen(false); setAssessmentAnswers(answers); setOpen(true); }} />
    </BookingContext.Provider>
  );
}
