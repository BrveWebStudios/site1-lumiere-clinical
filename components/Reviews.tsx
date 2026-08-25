const reviews = [
  {
    name: "Katherine M.",
    treatment: "Botox & Filler",
    quote:
      "Dr. Voss actually explains the anatomy before she treats anything. First med spa where I didn't feel upsold — just a clear plan and natural results.",
  },
  {
    name: "Priya S.",
    treatment: "HydraFacial",
    quote:
      "Renee is meticulous. I've been to three other spas in Scottsdale and this is the first time my skin looked calm the next day, not irritated.",
  },
  {
    name: "David H.",
    treatment: "Laser Hair Removal",
    quote:
      "Booked six sessions after the free consult. Front desk actually reminds you before appointments instead of you chasing them. Rare.",
  },
  {
    name: "Meagan R.",
    treatment: "Microneedling + PRP",
    quote:
      "Three sessions in and my acne scarring is noticeably softer. Jordan walked me through exactly what to expect at each stage.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="border-b border-line bg-bg py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[52ch]">
            <p className="eyebrow mb-4">Patient Reviews</p>
            <h2 className="font-head text-[2rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
              4.9 out of 5, from 380+ reviews.
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5">
            <span className="font-head text-[1.1rem] font-bold text-ink">4.9</span>
            <span className="text-accent">★★★★★</span>
            <span className="text-[12px] text-muted">Google</span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-xl2 border border-line bg-surface p-6 shadow-card">
              <span className="text-accent">★★★★★</span>
              <p className="mt-3 text-[13.5px] leading-relaxed text-body">
                &ldquo;{r.quote}&rdquo;
              </p>
              <p className="mt-4 text-[13px] font-semibold text-ink">{r.name}</p>
              <p className="text-[12px] text-muted">{r.treatment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
