const cases = [
  { label: "Neuromodulator — Forehead & Glabella", weeks: "Results at 2 weeks" },
  { label: "HA Filler — Cheek & Jawline Contour", weeks: "Results at 3 weeks" },
  { label: "Microneedling + PRP — Acne Scarring", weeks: "Results after 3 sessions" },
  { label: "Laser Hair Removal — Full Legs", weeks: "Results after 6 sessions" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="border-b border-line bg-bg py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-[52ch]">
          <p className="eyebrow mb-4">Real Patient Results</p>
          <h2 className="font-head text-[2rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
            Before &amp; after, unfiltered.
          </h2>
          <p className="mt-4 text-muted">
            Shown with written patient consent. Individual results vary by
            skin type, technique and aftercare.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((c) => (
            <div key={c.label} className="overflow-hidden rounded-xl2 border border-line bg-surface shadow-card">
              <div className="grid aspect-square grid-cols-2 divide-x divide-line">
                <div className="flex items-center justify-center bg-surface2">
                  <span className="font-head text-[11px] font-bold uppercase tracking-widest text-muted">
                    Before
                  </span>
                </div>
                <div className="flex items-center justify-center bg-primary/10">
                  <span className="font-head text-[11px] font-bold uppercase tracking-widest text-primary">
                    After
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[13px] font-semibold text-ink">{c.label}</p>
                <p className="mt-1 text-[12px] text-muted">{c.weeks}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[12.5px] text-muted">
          Photo placeholders shown — patient before/after photography is
          added during onboarding with signed release forms.
        </p>
      </div>
    </section>
  );
}
