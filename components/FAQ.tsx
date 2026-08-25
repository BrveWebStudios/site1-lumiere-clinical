const faqs = [
  {
    q: "Do I need a consultation before treatment?",
    a: "Yes. Every new patient meets with a provider first — no exceptions, even for returning treatments like Botox. It's complimentary and takes about 20 minutes.",
  },
  {
    q: "Does it hurt, and is there downtime?",
    a: "Neuromodulators and fillers use a fine needle with topical numbing available; most patients describe mild pressure. Laser and microneedling can cause temporary redness for 24–48 hours. HydraFacial has zero downtime.",
  },
  {
    q: "How many units of Botox will I need?",
    a: "It depends on muscle strength and treatment goals. Typical forehead + glabella + crow's feet ranges from 40–64 units. Your provider will give you an exact quote at consultation before anything is injected.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes, we accept CareCredit and Cherry for treatment plans over $500, with 0% interest options for qualified applicants.",
  },
  {
    q: "What's your cancellation policy?",
    a: "We ask for 24 hours' notice. Late cancellations or no-shows are subject to a $50 fee, which is credited toward your next visit.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="border-b border-line bg-surface py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-12 max-w-[52ch]">
          <p className="eyebrow mb-4">Questions</p>
          <h2 className="font-head text-[2rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
            Frequently asked.
          </h2>
        </div>

        <div className="mx-auto max-w-[760px] divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-head text-[15px] font-semibold text-ink">
                {f.q}
                <span className="faq-icon flex h-6 w-6 flex-none items-center justify-center rounded-full border border-line text-[14px] text-muted transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
