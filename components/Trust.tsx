import Image from "next/image";

const imageBlur = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNmZGYzZGQiLz48L3N2Zz4=";

export function Trust() {
  return (
    <section id="trust" className="bg-plum px-4 py-14 text-cream sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-9 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 className="section-heading max-w-md text-cream">What would you like to know about your care?</h2>
          <Image src="/images/consultation-space.jpg" alt="A bright sitting room with a sofa beside a large window" width={5472} height={3648} sizes="(max-width: 1023px) 100vw, 42vw" loading="lazy" placeholder="blur" blurDataURL={imageBlur} className="mt-8 aspect-3/2 w-full rounded-card object-cover" />
          <p className="mt-2 text-sm text-cream/75">Example of a quiet space for an online conversation</p>
        </div>
        <div className="grid gap-5 border-t border-cream/25 pt-6 sm:pt-8">
          <article className="grid gap-2 border-b border-cream/20 pb-5 sm:grid-cols-[.7fr_1.3fr]">
            <h3 className="feature-heading text-cream">Privacy</h3>
            <p className="body-copy text-cream/85">[Add approved details about confidentiality and data storage.]</p>
          </article>
          <article className="grid gap-2 border-b border-cream/20 pb-5 sm:grid-cols-[.7fr_1.3fr]">
            <h3 className="feature-heading text-cream">Clinical support</h3>
            <p className="body-copy text-cream/85">[Confirm how therapists are supported and supervised.]</p>
          </article>
          <article className="grid gap-2 border-b border-cream/20 pb-5 sm:grid-cols-[.7fr_1.3fr]">
            <h3 className="feature-heading text-cream">Changing therapists</h3>
            <p className="body-copy text-cream/85">[Add the verified process for requesting a different therapist.]</p>
          </article>
        </div>
      </div>
    </section>
  );
}
