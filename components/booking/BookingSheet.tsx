"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { bookSlot, getSlots } from "@/lib/booking";
import { formatDateKey, formatSlotTime, getNextWeekdays } from "@/lib/data";
import type { BookingState, Slot } from "@/lib/types";
import { CloseIcon, CheckIcon } from "../Icons";
import { RadioCard } from "./RadioCard";
import type { AssessmentAnswers } from "@/lib/assessments";

const concerns = [
  { label: "I've been feeling anxious or overwhelmed" },
  { label: "I'm going through something difficult", hint: "a breakup, loss, life change" },
  { label: "My relationships feel strained or stuck" },
  { label: "I've been feeling low or disconnected" },
  { label: "I think I might have ADHD, OCD or something similar" },
  { label: "I want to understand myself better" },
  { label: "I can't really explain it" },
  { label: "Something else" },
];
const genders = ["Male", "Female", "Non-binary", "Prefer not to say"];

export function BookingSheet({ open, onClose, assessmentAnswers }: { open: boolean; onClose: () => void; assessmentAnswers?: AssessmentAnswers }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [dates, setDates] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [slotTaken, setSlotTaken] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus(); }
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      const initialDates = getNextWeekdays(new Date());
      setDates(initialDates);
      setSelectedDate(initialDates[0] ?? "");
    }, 0);
    return () => { window.clearTimeout(timer); document.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; previous?.focus(); };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !selectedDate) return;
    let active = true;
    getSlots(selectedDate).then((result) => { if (active) setSlots(result); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [open, selectedDate]);

  if (!open) return null;
  const forOther = state.details.whoFor === "someone-else";
  const chosenSlot = slots.find((slot) => slot.start === state.details.slotId);
  const groups = [
    { title: "Morning", slots: slots.filter((slot) => { const h = Number(new Date(slot.start).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false })); return h >= 9 && h < 12; }) },
    { title: "Afternoon", slots: slots.filter((slot) => { const h = Number(new Date(slot.start).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false })); return h >= 12 && h <= 15; }) },
    { title: "Late afternoon", slots: slots.filter((slot) => Number(new Date(slot.start).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false })) > 15) },
  ];
  async function confirm() {
    if (!chosenSlot?.available) { setSlotTaken(true); return; }
    const result = await bookSlot({ ...state.details, ...(assessmentAnswers ? { assessmentAnswers } : {}) });
    setBookingId(result.bookingId);
    dispatch({ type: "STEP", step: 6 });
  }
  function chooseDate(date: string) {
    setLoading(true); setSlots([]); setSlotTaken(false);
    dispatch({ type: "DETAIL", key: "slotId", value: "" }); setSelectedDate(date);
  }

  return <div className="fixed inset-0 z-70 flex items-end justify-center bg-plum/45 sm:items-center sm:p-6" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="booking-title" className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-card bg-cream text-plum shadow-sheet sm:max-w-xl sm:rounded-card">
      <div className="flex shrink-0 items-center justify-between px-5 pb-4 pt-5 sm:px-7 sm:pt-7">
        <p className="flex items-center gap-2 text-sm font-bold text-purple" aria-live="polite"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink">{state.step}</span>Step {state.step} of 6</p>
        <button type="button" onClick={onClose} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-plum/15" aria-label="Close booking flow"><CloseIcon /></button>
      </div>

      {state.step === 1 && <StepFrame onBack={null} onContinue={() => dispatch({ type: "STEP", step: 2 })} disabled={!state.details.whoFor} continueText={state.details.whoFor ? "Continue" : "Choose an option to continue"}>
        <h2 id="booking-title" className="font-serif text-3xl font-semibold text-purple">Who is this for?</h2><p className="mt-2 text-base leading-7">This helps us match you with the right psychologist.</p>
        <fieldset className="mt-5 grid gap-3"><legend className="sr-only">Who is this for?</legend>
          <RadioCard name="who-for" value="myself" label="For myself" checked={state.details.whoFor === "myself"} onChange={(v) => dispatch({ type: "DETAIL", key: "whoFor", value: v })} />
          <RadioCard name="who-for" value="someone-else" label="For someone I care about" hint="a family member, partner or friend" checked={forOther} onChange={(v) => dispatch({ type: "DETAIL", key: "whoFor", value: v })} />
        </fieldset>
      </StepFrame>}

      {state.step === 2 && <StepFrame onBack={() => dispatch({ type: "STEP", step: 1 })} onContinue={() => dispatch({ type: "STEP", step: 3 })} disabled={!state.details.concern} continueText={state.details.concern ? "Continue" : "Choose an option to continue"}>
        <h2 id="booking-title" className="font-serif text-3xl font-semibold text-purple">{forOther ? "What brings them here?" : "What brings you here?"}</h2><p className="mt-2 text-base leading-7">Pick whatever feels closest. You can change it later.</p>
        <fieldset className="mt-5 grid gap-3"><legend className="sr-only">{forOther ? "What brings them here?" : "What brings you here?"}</legend>{concerns.map((o) => <RadioCard key={o.label} name="concern" value={o.label} label={o.label} hint={o.hint} checked={state.details.concern === o.label} onChange={(v) => dispatch({ type: "DETAIL", key: "concern", value: v })} />)}</fieldset>
        {state.details.concern === "Something else" && <label className="mt-4 block text-sm font-bold text-purple" htmlFor="other-concern">Tell us in a few words, if you&apos;d like<input id="other-concern" value={state.details.otherConcern} onChange={(e) => dispatch({ type: "DETAIL", key: "otherConcern", value: e.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-plum/20 bg-cream px-4 text-base text-plum" /></label>}
      </StepFrame>}

      {state.step === 3 && <StepFrame onBack={() => dispatch({ type: "STEP", step: 2 })} onContinue={() => dispatch({ type: "STEP", step: 4 })} continueText={state.details.gender ? "Continue" : "Skip for now"}>
        <div className="flex items-center justify-between gap-3"><h2 id="booking-title" className="font-serif text-3xl font-semibold text-purple">{forOther ? "What's their gender?" : "What's your gender?"}</h2><span className="shrink-0 rounded-full bg-pink px-3 py-1 text-xs font-bold text-purple">Optional</span></div>
        <p className="mt-2 text-base leading-7">This helps us match you with the right psychologist. You can skip this.</p>
        <fieldset className="mt-5 grid gap-3"><legend className="sr-only">{forOther ? "What's their gender?" : "What's your gender?"} (optional)</legend>{genders.map((g) => <RadioCard key={g} name="gender" value={g} label={g} checked={state.details.gender === g} onChange={(v) => dispatch({ type: "DETAIL", key: "gender", value: v })} />)}</fieldset>
      </StepFrame>}

      {state.step === 4 && <StepFrame onBack={() => dispatch({ type: "STEP", step: 3 })} onContinue={() => dispatch({ type: "STEP", step: 5 })} disabled={!state.details.name || (!state.details.email && !state.details.phone)} continueText="Continue">
        <h2 id="booking-title" className="font-serif text-3xl font-semibold text-purple">Your contact details</h2><p className="mt-2 text-base leading-7">{forOther ? "We'll contact you to arrange support for them." : "How can we reach you about your call?"}</p>
        <label className="mt-5 block text-sm font-bold text-purple">{forOther ? "Your name" : "Name"}<input autoComplete="name" value={state.details.name} onChange={(e) => dispatch({ type: "DETAIL", key: "name", value: e.target.value })} className="mt-1 min-h-12 w-full rounded-xl border border-plum/20 bg-cream px-3 text-base text-plum" /></label>
        <label className="mt-3 block text-sm font-bold text-purple">{forOther ? "Your phone or email" : "Phone or email"}<input autoComplete="email" type="text" value={state.details.email} onChange={(e) => dispatch({ type: "DETAIL", key: "email", value: e.target.value, clear: "phone" })} placeholder="Email address" className="mt-1 min-h-12 w-full rounded-xl border border-plum/20 bg-cream px-3 text-base text-plum placeholder:text-plum/50" /></label>
        <p className="my-2 text-center text-sm">or</p><input aria-label={forOther ? "Your phone number" : "Phone number"} autoComplete="tel" type="tel" value={state.details.phone} onChange={(e) => dispatch({ type: "DETAIL", key: "phone", value: e.target.value, clear: "email" })} placeholder="Phone number" className="min-h-12 w-full rounded-xl border border-plum/20 bg-cream px-3 text-base text-plum placeholder:text-plum/50" />
      </StepFrame>}

      {state.step === 5 && <StepFrame onBack={() => dispatch({ type: "STEP", step: 4 })} onContinue={confirm} disabled={!chosenSlot?.available} continueText="Book this call">
        <h2 id="booking-title" className="font-serif text-3xl font-semibold text-purple">Choose a 15-minute call</h2><p className="mt-2 text-base leading-7">Times are in India Standard Time (IST).</p>
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Available weekdays">{dates.map((date) => <button key={date} type="button" onClick={() => chooseDate(date)} className={`min-h-16 min-w-24 shrink-0 rounded-xl border px-3 text-center ${selectedDate === date ? "border-purple bg-pink text-purple" : "border-plum/20 bg-cream"}`} aria-pressed={selectedDate === date}><span className="block text-xs font-bold">{formatDateKey(date).split(" ").slice(0, 2).join(" ")}</span><span className="mt-1 block text-sm">{formatDateKey(date).split(" ").slice(-1)[0]}</span></button>)}</div>
        {loading ? <p className="mt-6 rounded-xl bg-pink p-5 text-center font-bold" role="status">Loading available times…</p> : !slots.length ? <p className="mt-6 rounded-xl bg-pink p-5 text-center" role="status">No slots available for this day. Please choose another date.</p> : <div className="mt-6 space-y-5">{groups.map((group) => group.slots.length > 0 && <fieldset key={group.title}><legend className="mb-2 text-sm font-bold text-purple">{group.title}</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{group.slots.map((slot) => <button key={slot.start} type="button" disabled={!slot.available} onClick={() => { dispatch({ type: "DETAIL", key: "slotId", value: slot.start }); setSlotTaken(false); }} className={`flex min-h-12 items-center justify-center gap-1 rounded-xl border px-2 text-sm font-bold ${!slot.available ? "border-plum/10 bg-pink/60 text-plum/55" : state.details.slotId === slot.start ? "border-2 border-purple bg-pink text-purple" : "border-plum/20 bg-cream"}`} aria-pressed={state.details.slotId === slot.start}>{!slot.available ? "Booked" : state.details.slotId === slot.start ? <><CheckIcon className="h-4 w-4" />{formatSlotTime(slot.start)}</> : formatSlotTime(slot.start)}</button>)}</div></fieldset>)}</div>}
        {slotTaken && <p className="mt-4 rounded-xl border border-purple bg-pink p-3 text-sm font-bold" role="alert">That slot was just taken. Please choose another time.</p>}
      </StepFrame>}

      {state.step === 6 && <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-7 text-center sm:px-7"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime text-plum"><CheckIcon /></span><h2 id="booking-title" className="mt-4 font-serif text-3xl font-semibold text-purple">You&apos;re all set</h2><p className="mx-auto mt-3 max-w-sm leading-7">Your 15-minute call is confirmed for <strong>{formatDateKey(selectedDate, "full")}</strong> at <strong>{chosenSlot ? formatSlotTime(chosenSlot.start) : ""} IST</strong>.</p><div className="mx-auto mt-5 max-w-sm rounded-xl bg-pink p-4 text-left text-sm"><h3 className="font-bold text-purple">Booking summary</h3><p className="mt-2">For: <strong>{forOther ? "Someone I care about" : "Myself"}</strong></p>{state.details.gender && <p className="mt-1">Gender: <strong>{state.details.gender}</strong></p>}<p className="mt-1">Reason: <strong>{state.details.concern}</strong></p></div><p className="mt-3 text-sm">Reference: <strong>{bookingId}</strong></p><button onClick={onClose} className="mt-5 min-h-12 rounded-button bg-purple px-6 font-bold text-cream">Done</button></div>}
    </div>
  </div>;
}

function StepFrame({ children, onBack, onContinue, disabled = false, continueText }: { children: React.ReactNode; onBack: (() => void) | null; onContinue: () => void; disabled?: boolean; continueText: string }) {
  return <><div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 sm:px-7">{children}</div><div className="flex shrink-0 gap-3 border-t border-plum/10 bg-cream px-5 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 sm:px-7">{onBack && <button type="button" onClick={onBack} aria-label="Go back" className="min-h-12 min-w-12 rounded-button border border-plum/20 px-4 font-bold">← <span className="sr-only">Back</span></button>}<button type="button" disabled={disabled} onClick={onContinue} className="min-h-12 flex-1 rounded-button bg-purple px-5 font-bold text-cream disabled:cursor-not-allowed disabled:bg-plum/20 disabled:text-plum/65">{continueText}</button></div></>;
}

const initialState: BookingState = { step: 1, details: { whoFor: "", concern: "", otherConcern: "", gender: "", name: "", email: "", phone: "", slotId: "" } };
type EditableBookingField = Exclude<keyof BookingState["details"], "assessmentAnswers">;
function reducer(state: BookingState, action: { type: "STEP"; step: BookingState["step"] } | { type: "DETAIL"; key: EditableBookingField; value: string; clear?: EditableBookingField }): BookingState {
  if (action.type === "STEP") return { ...state, step: action.step };
  const details = { ...state.details, [action.key]: action.value };
  if (action.clear) details[action.clear] = "";
  return { ...state, details };
}
