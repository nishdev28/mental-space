"use client";

import { useState } from "react";
import { ChevronDown } from "./Icons";

export function Faq() {
  const faqs = [
    ["How much does therapy cost?", "Pricing depends on the therapist and format. We confirm the cost clearly after your free call."],
    ["How do online sessions work?", "Your psychologist meets with you online by video call. [Add the approved platform and joining instructions.]"],
    ["What happens in the discovery call?", "A psychologist will call at the time you pick. The call is 15 minutes. You can ask about fit, format and next steps."],
    ["Can I change my therapist?", "Yes. If therapy is not progressing, Safe Start support can help you discuss a rematch."],
  ];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <h2 className="section-heading max-w-sm text-purple">Before you decide</h2>
        </div>
        <div className="border-t border-plum/20">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="border-b border-plum/20">
              <h3>
                <button onClick={() => setOpen(open === index ? null : index)} className="flex min-h-20 w-full items-center justify-between gap-5 py-4 text-left feature-heading" aria-expanded={open === index}>
                  <span>{question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open === index ? "rotate-180" : ""}`} />
                </button>
              </h3>
              {open === index && <p className="body-copy max-w-2xl pb-6 pr-8">{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
