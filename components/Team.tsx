const team = [
  {
    initials: "AV",
    name: "Alina Voss, MD",
    role: "Board-Certified Dermatologist · Medical Director",
    bio: "American Board of Dermatology. 14 years in practice. Fellowship-trained in cosmetic dermatologic surgery.",
  },
  {
    initials: "RK",
    name: "Renee Kapoor, RN, BSN",
    role: "Lead Aesthetic Injector",
    bio: "Allergan-certified Master Injector. 6,000+ neuromodulator and filler treatments performed since 2017.",
  },
  {
    initials: "JT",
    name: "Jordan Tam, LE",
    role: "Licensed Medical Esthetician",
    bio: "Certified in HydraFacial, chemical peels and medical-grade skincare protocols. 8 years in clinical esthetics.",
  },
];

export default function Team() {
  return (
    <section id="team" className="border-b border-line bg-surface py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-[52ch]">
          <p className="eyebrow mb-4">Your Providers</p>
          <h2 className="font-head text-[2rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
            Licensed. Certified. Accountable.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="rounded-xl2 border border-line bg-bg p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-head text-[15px] font-bold text-white">
                {m.initials}
              </div>
              <h3 className="mt-4 font-head text-[1.05rem] font-bold text-ink">
                {m.name}
              </h3>
              <p className="mt-1 text-[12.5px] font-semibold uppercase tracking-wide text-primary">
                {m.role}
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                {m.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
