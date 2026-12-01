"use client";

import { useBooking } from "./BookingProvider";
import { ArrowRight } from "./Icons";

const items = [
  ["ADHD Screening", "3 min"],
  ["Anxiety Assessment", "3 min"],
  ["Depression Screening", "3 min"],
  ["OCD Screening", "4 min"],
] as const;

export function Assessments() {
  const { openBooking } = useBooking();

  return (
    <section id="assessments" className="border-y border-plum/15 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-heading max-w-md text-purple">Self-assessments</h2>
          <p className="body-copy mt-4 max-w-sm">A screening can be a first look at what you have been noticing. It cannot give you a diagnosis.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(([title, time]) => (
            <button key={title} type="button" onClick={openBooking} className="group flex min-h-40 flex-col items-start justify-between rounded-card border border-plum/25 bg-cream p-5 text-left transition-colors hover:border-purple hover:bg-pink/60 focus-visible:border-purple sm:p-6">
              <span className="text-sm font-bold text-purple">{time}</span>
              <span className="mt-5 flex w-full items-end justify-between gap-3">
                <span className="feature-heading text-plum">{title}</span>
                <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-purple underline decoration-transparent underline-offset-4 group-hover:decoration-purple">Ask about it <ArrowRight className="h-4 w-4" /></span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
