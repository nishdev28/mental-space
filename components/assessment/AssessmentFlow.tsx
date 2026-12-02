"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { adhdAssessment, type AssessmentAnswers } from "@/lib/assessments";
import { ArrowRight, CloseIcon } from "../Icons";
import { AssessmentOptionCard } from "./AssessmentOptionCard";

export function AssessmentFlow({ open, onClose, onBook }: { open: boolean; onClose: () => void; onBook: (answers?: AssessmentAnswers) => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [share, setShare] = useState(false);
  const questions = adhdAssessment.questions;
  const question = questions[step];

  function reset() {
    setStep(0);
    setAnswers({});
    setShare(false);
  }
  const close = useCallback(() => {
    setStep(0);
    setAnswers({});
    setShare(false);
    onClose();
  }, [onClose]);
  function changeAnswer(id: string, value: string | string[]) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("button, input, textarea")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), textarea:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; previous?.focus(); };
  }, [open, close]);

  if (!open) return null;
  const currentAnswer = question ? answers[question.id] : undefined;
  const resultSentences = questions.flatMap((item) => {
    const answer = answers[item.id];
    if (!answer || (Array.isArray(answer) && answer.length === 0)) return [];
    const values = Array.isArray(answer) ? answer : [answer];
    return [`${item.text} ${values.join(", ")}.`];
  });

  return (
    <div className="fixed inset-0 z-70 flex items-end justify-center bg-plum/45 sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="assessment-title" className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-card bg-cream text-plum shadow-sheet sm:max-w-xl sm:rounded-card">
        <header className="flex shrink-0 items-center justify-between px-5 pb-4 pt-5 sm:px-7 sm:pt-7">
          <div className="flex items-center gap-3" aria-live="polite">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink text-sm font-bold text-purple">{step < questions.length ? step + 1 : questions.length}</span>
            <span className="text-sm font-bold text-purple">{step < questions.length ? `Question ${step + 1} of ${questions.length}` : "Your summary"}</span>
          </div>
          <button type="button" onClick={close} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-plum/15" aria-label="Close assessment"><CloseIcon /></button>
        </header>

        {question ? <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 sm:px-7">
          <h2 id="assessment-title" className="font-serif text-3xl font-semibold leading-tight text-purple">{question.text}</h2>
          {step === 5 && <p className="mt-2 text-base leading-7">Other things can feel like ADHD.</p>}
          {question.type === "text" ? <label className="mt-5 block" htmlFor="assessment-notes"><span className="sr-only">Anything you&apos;d like the psychologist to know?</span><textarea id="assessment-notes" value={typeof currentAnswer === "string" ? currentAnswer : ""} onChange={(event) => changeAnswer(question.id, event.target.value)} rows={5} className="w-full rounded-xl border border-plum/20 bg-cream p-4 text-base leading-6 text-plum focus-visible:outline-2 focus-visible:outline-purple" /></label> : <fieldset className="mt-5 grid gap-2">
            <legend className="sr-only">{question.text}</legend>
            {question.options?.map((option) => {
              const selected = Array.isArray(currentAnswer) ? currentAnswer.includes(option.label) : currentAnswer === option.label;
              return <AssessmentOptionCard key={option.id} id={`assessment-${question.id}-${option.id}`} name={`assessment-${question.id}`} label={option.label} checked={selected} multiple={question.type === "multiple"} onChange={() => {
                if (question.type === "single") changeAnswer(question.id, option.label);
                else {
                  const selectedValues = Array.isArray(currentAnswer) ? currentAnswer : [];
                  changeAnswer(question.id, selected ? selectedValues.filter((value) => value !== option.label) : [...selectedValues, option.label]);
                }
              }} />;
            })}
          </fieldset>}
        </div> : <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 sm:px-7">
          <h2 id="assessment-title" className="font-serif text-3xl font-semibold text-purple">Here is what you told us.</h2>
          {resultSentences.length > 0 ? <ul className="mt-4 grid gap-2">{resultSentences.map((line) => <li key={line} className="rounded-xl border border-plum/15 bg-pink/50 p-3 text-sm leading-6">{line}</li>)}</ul> : <p className="mt-4 text-base leading-7">You skipped the questions. That is okay. You can still talk with a psychologist.</p>}
          <p className="mt-5 text-base leading-7">These experiences are worth talking through. They don&apos;t mean you have ADHD, and they don&apos;t rule it out.</p>
          <p className="mt-3 text-base leading-7">Only a clinical assessment with a psychologist can look at this properly.</p>
          <label className="mt-5 flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-plum/20 p-3 text-sm leading-6">
            <input type="checkbox" checked={share} onChange={(event) => setShare(event.target.checked)} className="mt-1 h-5 w-5 accent-purple focus-visible:outline-2 focus-visible:outline-purple" />
            <span>Share these answers with my psychologist before the call</span>
          </label>
          <p className="mt-4 text-sm leading-6">If you are in distress right now, see our <a className="font-bold text-purple underline" href="#footer" onClick={close}>crisis support information</a>.</p>
        </div>}

        <footer className="flex shrink-0 gap-3 border-t border-plum/10 bg-cream px-5 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 sm:px-7">
          {step > 0 && <button type="button" onClick={() => setStep((value) => value - 1)} aria-label="Go back" className="min-h-12 min-w-12 rounded-button border border-plum/20 px-4 font-bold">← <span className="sr-only">Back</span></button>}
          {step < questions.length ? <><button type="button" onClick={() => setStep((value) => value + 1)} className="min-h-12 rounded-button px-4 font-bold text-purple underline underline-offset-4">Skip</button><button type="button" onClick={() => setStep((value) => value + 1)} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-button bg-purple px-5 font-bold text-cream">Continue <ArrowRight /></button></> : <button type="button" onClick={() => { const sharedAnswers = share ? answers : undefined; reset(); onBook(sharedAnswers); }} className="min-h-12 flex-1 rounded-button bg-purple px-5 font-bold text-cream">Book a free call</button>}
        </footer>
        {step === questions.length && <div className="shrink-0 px-5 pb-3 text-center sm:px-7"><a href="#services" onClick={close} className="text-sm font-bold text-purple underline underline-offset-4">Learn about clinical ADHD assessments</a></div>}
      </div>
    </div>
  );
}
