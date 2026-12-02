"use client";

import Image from "next/image";
import { useBooking } from "./BookingProvider";
import { ArrowRight } from "./Icons";

const imageBlur = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNmZmU0ZjAiLz48L3N2Zz4=";

export function Hero() {
  const { openBooking, openAssessment } = useBooking();
  return (
    <section id="top" className="px-4 pb-12 pt-8 sm:px-6 sm:pb-20 sm:pt-14 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow text-purple">Online therapy across India</p>
          <h1 className="display-heading mt-5 text-purple">What if starting therapy felt simpler?</h1>
          <p className="body-copy mt-6 max-w-xl">A psychologist will call for 15 minutes, hear what brings you here and explain what could happen next.</p>
          <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button onClick={() => openBooking()} className="flex min-h-14 w-full items-center justify-center gap-2 rounded-button bg-purple px-6 font-bold text-cream transition-colors hover:bg-plum sm:w-auto">Book a free call <ArrowRight /></button>
            <p className="text-base font-bold text-plum">15 minutes · Free · Confidential · No pressure to book therapy</p>
          </div>
          {/* <button type="button" onClick={openAssessment} className="mt-3 min-h-11 text-left text-sm font-bold text-purple underline underline-offset-4">Not sure where to start? Find an assessment</button> */}
        </div>
        <figure className="relative mt-2 lg:mb-2 lg:mt-0">
          <Image src="/images/therapy-room.jpg" alt="A quiet living room with a sofa and plants in natural light" width={1728} height={2592} sizes="(max-width: 1023px) 100vw, 48vw" className="aspect-4/3 w-full rounded-card object-cover sm:aspect-5/4 lg:h-102.5" placeholder="blur" blurDataURL={imageBlur} fetchPriority="high" />
          {/* <figcaption className="mt-2 text-sm text-plum/75">Example of a calm space for a conversation</figcaption> */}
          <div className="absolute -top-4 right-3 rounded-lg bg-lime px-3 py-2 text-sm font-bold text-plum sm:right-5">15 minute call</div>
        </figure>
      </div>
    </section>
  );
}
