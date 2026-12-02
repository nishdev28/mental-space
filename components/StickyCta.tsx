"use client";

import { useEffect, useState } from "react";
import { useBooking } from "./BookingProvider";

export function StickyCta() {
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#top");
    const footer = document.querySelector("#footer");
    let heroPassed = false;
    let inFooter = false;
    const update = () => setVisible(heroPassed && !inFooter);
    const heroObserver = new IntersectionObserver(([entry]) => { heroPassed = !entry.isIntersecting; update(); }, { threshold: 0.05 });
    const footerObserver = new IntersectionObserver(([entry]) => { inFooter = entry.isIntersecting; update(); }, { threshold: 0.05 });
    if (hero) heroObserver.observe(hero); if (footer) footerObserver.observe(footer);
    return () => { heroObserver.disconnect(); footerObserver.disconnect(); };
  }, []);

  if (!visible) return null;
  return <div className="fixed inset-x-0 bottom-0 z-50 border-t border-plum/10 bg-cream px-4 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 sm:hidden"><button onClick={() => openBooking()} className="min-h-12 w-full rounded-button bg-purple px-5 font-bold text-cream transition-colors hover:bg-plum">Book a free call</button></div>;
}
