export function HowItWorks() {
  const steps = [
    ["01", "A psychologist calls you", "The call lasts 15 minutes. You can ask questions and say only what feels comfortable."],
    ["02", "We suggest a therapist", "After the call, we explain who may fit your concerns, preferences and schedule."],
    ["03", "You decide what comes next", "There is no obligation to begin therapy after the call."],
  ] as const;

  return (
    <section className="bg-pink px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-purple">What happens on the call</p>
        <h2 className="section-heading mt-4 max-w-xl text-purple">First, a 15-minute conversation.</h2>
        <div className="relative mt-10 grid gap-8 sm:mt-14 md:grid-cols-3 md:gap-7 md:before:absolute md:before:left-0 md:before:right-0 md:before:top-6 md:before:border-t-2 md:before:border-purple/25">
          {steps.map(([number, title, copy]) => (
            <article key={number} className="relative">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-purple bg-pink font-serif text-lg text-purple">{number}</span>
              <h3 className="feature-heading mt-5 text-plum">{title}</h3>
              <p className="body-copy mt-3 max-w-md text-plum/90">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
