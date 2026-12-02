import Image from "next/image";

const profiles = [
  { avatar: "/images/therapist-avatar-1.svg", name: "[Therapist name]", credentials: "[Credentials]", languages: "[Languages]" },
  { avatar: "/images/therapist-avatar-2.svg", name: "[Therapist name]", credentials: "[Credentials]", languages: "[Languages]" },
];

export function Therapists() {
  return (
    <section className="bg-cream px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-heading max-w-xl text-purple">Meet the people who may support you.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {profiles.map((profile) => (
            <figure key={profile.avatar} className="flex flex-col items-start">
              <Image src={profile.avatar} alt="Palette-coloured placeholder portrait for a therapist profile" width={680} height={850} className="aspect-4/5 w-full max-w-[340px] rounded-card object-cover" />
              <figcaption className="mt-2 text-sm font-bold text-plum/75">Placeholder photo</figcaption>
              <div className="mt-5 max-w-md border-l-2 border-purple pl-5">
                <h3 className="feature-heading text-plum">{profile.name}</h3>
                <p className="mt-2 body-copy">{profile.credentials}</p>
                <p className="mt-1 text-sm font-bold">Languages: {profile.languages}</p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
