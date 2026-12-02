"use client";

import { assessmentCatalog } from "@/lib/assessments";
import { useBooking } from "./BookingProvider";
import { ArrowRight } from "./Icons";

export function Assessments({ showPageAction = false }: { showPageAction?: boolean }) {
  const { openAssessment } = useBooking();

  return (
    <section id="assessments" className="bg-pink px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-heading max-w-md text-purple">Self-assessments</h2>
            <p className="body-copy mt-4 max-w-2xl">A screening can be a first look at what you have been noticing. It cannot give you a diagnosis.</p>
          </div>
          {showPageAction && <button type="button" onClick={openAssessment} className="flex min-h-12 items-center gap-2 rounded-button bg-purple px-5 font-bold text-cream">Find an assessment <ArrowRight /></button>}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {assessmentCatalog.map((item) => item.id === "adhd" ? (
            <button key={item.id} type="button" onClick={openAssessment} className="group flex min-h-48 flex-col items-start rounded-card border border-plum/25 bg-cream p-5 text-left transition-colors hover:border-purple hover:bg-cream/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple">
              <span className="text-sm font-bold text-purple">{item.duration}</span>
              <span className="mt-3 font-serif text-2xl leading-tight text-plum">{item.name}</span>
              <span className="mt-2 text-sm leading-6 text-plum/85">{item.description}</span>
              <span className="mt-auto flex min-h-11 items-center gap-1 pt-3 text-sm font-bold text-purple underline underline-offset-4">Find an assessment <ArrowRight className="h-4 w-4" /></span>
            </button>
          ) : (
            <div key={item.id} className="flex min-h-48 flex-col items-start rounded-card border border-plum/25 bg-cream p-5">
              <span className="text-sm font-bold text-purple">{item.duration}</span>
              <span className="mt-3 font-serif text-2xl leading-tight text-plum">{item.name}</span>
              <span className="mt-2 text-sm leading-6 text-plum/85">{item.description}</span>
              <span className="mt-auto pt-3 text-sm font-bold text-plum/70">Coming soon</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-plum/85">These are not diagnoses. A psychologist can help you make sense of the results.</p>
      </div>
    </section>
  );
}
