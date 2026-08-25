const services = [
  {
    name: "Neuromodulators",
    sub: "Botox · Dysport · Jeuveau",
    price: "$12–$15 / unit",
    desc: "Smooths dynamic wrinkles from forehead lines, crow's feet and glabellar lines. Dosed precisely by our injectors, not sold in packages.",
  },
  {
    name: "Dermal Fillers",
    sub: "Juvéderm · Restylane · RHA",
    price: "$700–$950 / syringe",
    desc: "Hyaluronic acid fillers for cheeks, lips, jawline and under-eye hollows. Includes a follow-up check at 2 weeks.",
  },
  {
    name: "Laser Hair Removal",
    sub: "Candela GentleMax Pro",
    price: "$99–$349 / session",
    desc: "FDA-cleared diode and Nd:YAG laser suited to all skin tones. Packages of 6 sessions available at a reduced rate.",
  },
  {
    name: "HydraFacial",
    sub: "Signature · Deluxe · Platinum",
    price: "$199–$325",
    desc: "Medical-grade hydradermabrasion — cleanse, extract and hydrate in one session. Zero downtime.",
  },
  {
    name: "Microneedling with PRP",
    sub: "SkinPen + platelet-rich plasma",
    price: "$450–$650",
    desc: "Collagen induction therapy for acne scarring, texture and fine lines, boosted with your own growth factors.",
  },
  {
    name: "CoolSculpting Elite",
    sub: "Non-invasive fat reduction",
    price: "$750–$1,500 / area",
    desc: "FDA-cleared cryolipolysis for abdomen, flanks and chin. Results typically visible at 8–12 weeks.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-b border-line bg-surface py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-[52ch]">
          <p className="eyebrow mb-4">Treatments</p>
          <h2 className="font-head text-[2rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
            Clinical treatments, transparent pricing.
          </h2>
          <p className="mt-4 text-muted">
            Every price reflects the actual product and provider time — no
            hidden consultation fees, no bait-and-switch quotes.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.name}
              className="flex flex-col rounded-xl2 border border-line bg-bg p-6 transition hover:border-primary/40 hover:shadow-card"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                {s.sub}
              </p>
              <h3 className="mt-2 font-head text-[1.15rem] font-bold text-ink">
                {s.name}
              </h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted">
                {s.desc}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="font-head text-[1rem] font-bold text-ink">
                  {s.price}
                </span>
                <a
                  href="#book"
                  className="text-[13px] font-semibold text-primary hover:text-primarydark"
                >
                  Book →
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[12.5px] text-muted">
          Pricing reflects typical ranges for the Phoenix metro area and varies
          by treatment area, product volume and provider. Exact pricing is
          confirmed at your complimentary consultation.
        </p>
      </div>
    </section>
  );
}
