export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line bg-bg">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/5" />
      <div className="pointer-events-none absolute -left-32 top-64 h-[360px] w-[360px] rounded-full bg-accent/10" />

      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div>
          <p className="eyebrow mb-5">Board-Certified Dermatology · Scottsdale, AZ</p>
          <h1 className="font-head text-[2.5rem] font-extrabold leading-[1.04] tracking-tight text-ink sm:text-[3.1rem] lg:text-[3.6rem]">
            Precise, evidence-based
            <br />
            skin care for real results.
          </h1>
          <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-muted">
            Lumière is a physician-led dermatology and medical aesthetics practice.
            Every treatment plan is designed by board-certified providers using
            FDA-cleared technology — no gimmicks, no upselling, just careful,
            clinical work.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              id="book"
              href="#location"
              className="rounded-full bg-primary px-7 py-3.5 text-[14px] font-semibold text-white shadow-card transition hover:bg-primarydark"
            >
              Book Your Consultation
            </a>
            <a
              href="#services"
              className="text-[14px] font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-primary"
            >
              View services &amp; pricing
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-[13px] text-muted">
            <span><strong className="text-ink">14+ years</strong> in practice</span>
            <span><strong className="text-ink">3</strong> board-certified providers</span>
            <span><strong className="text-ink">4.9★</strong> from 380+ patients</span>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] w-full rounded-xl2 border border-line bg-gradient-to-br from-surface2 to-white shadow-card">
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0F6B5C" strokeWidth="1.6">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.4" />
                </svg>
              </div>
              <p className="font-head text-[15px] font-semibold text-ink">
                7134 E Camelback Rd, Suite 220
              </p>
              <p className="text-[13px] text-muted">Scottsdale, AZ 85251</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden w-52 rounded-xl2 border border-line bg-surface p-4 shadow-card sm:block">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Next available</p>
            <p className="mt-1 font-head text-[15px] font-bold text-ink">Thu, 10:00 AM</p>
            <p className="text-[12px] text-muted">with Dr. Alina Voss, MD</p>
          </div>
        </div>
      </div>
    </section>
  );
}
