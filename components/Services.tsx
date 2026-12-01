export function Services() {
  const services = [
    ["Individual Therapy", "For anxiety, low mood, grief, ADHD, OCD and other concerns."],
    ["Couple's Therapy", "Time to understand repeated patterns and talk in a steadier way."],
    ["Clinical Assessments", "ADHD, learning disabilities and personality assessments with clear explanations."],
  ] as const;

  return (
    <section id="services" className="bg-purple px-4 py-16 text-cream sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <h2 className="section-heading max-w-sm text-cream">Where do you want to begin?</h2>
          <div className="border-t border-cream/30">
            {services.map(([title, copy], index) => (
              <article id={title === "Couple's Therapy" ? "couples" : undefined} key={title} className="grid gap-3 border-b border-cream/30 py-7 sm:grid-cols-[2.5rem_1fr_1fr]">
                <span className="font-serif text-xl text-lime">0{index + 1}</span>
                <h3 className="feature-heading text-cream">{title}</h3>
                <p className="body-copy text-cream/90">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
