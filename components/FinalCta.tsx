"use client";

import { useBooking } from "./BookingProvider";
import { ArrowRight } from "./Icons";

export function FinalCta() {
  const { openBooking } = useBooking();
  return (
    <section id="final-cta" className="bg-pink px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-end gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <h2 className="section-heading text-purple">Would a short call help?</h2>
          <p className="body-copy mt-3">Choose a time and a psychologist will call for 15 minutes. You can ask questions before deciding what comes next.</p>
        </div>
        <button onClick={() => openBooking()} className="flex min-h-14 w-full items-center justify-center gap-2 rounded-button bg-purple px-6 font-bold text-cream transition-colors hover:bg-plum sm:w-auto">
          Book a free call <ArrowRight />
        </button>
      </div>
    </section>
  );
}
