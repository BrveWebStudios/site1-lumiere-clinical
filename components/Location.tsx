const hours = [
  ["Monday", "9:00 AM – 6:00 PM"],
  ["Tuesday", "9:00 AM – 6:00 PM"],
  ["Wednesday", "9:00 AM – 7:00 PM"],
  ["Thursday", "9:00 AM – 7:00 PM"],
  ["Friday", "9:00 AM – 5:00 PM"],
  ["Saturday", "10:00 AM – 3:00 PM"],
  ["Sunday", "Closed"],
];

export default function Location() {
  return (
    <section id="location" className="bg-bg py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="eyebrow mb-4">Visit Us</p>
          <h2 className="font-head text-[2rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
            Scottsdale, Arizona.
          </h2>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-primary">Address</p>
              <p className="mt-1 text-[15px] text-ink">7134 E Camelback Rd, Suite 220</p>
              <p className="text-[15px] text-ink">Scottsdale, AZ 85251</p>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-primary">Phone</p>
              <a href="tel:+14802205519" className="mt-1 block text-[15px] text-ink hover:text-primary">
                (480) 220-5519
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-primary">Email</p>
              <a href="mailto:hello@lumiere-derm.com" className="mt-1 block text-[15px] text-ink hover:text-primary">
                hello@lumiere-derm.com
              </a>
            </div>
          </div>

          <a
            href="#book"
            className="mt-10 inline-block rounded-full bg-primary px-7 py-3.5 text-[14px] font-semibold text-white shadow-card transition hover:bg-primarydark"
          >
            Request an Appointment
          </a>
        </div>

        <div className="rounded-xl2 border border-line bg-surface p-6 shadow-card sm:p-8">
          <h3 className="font-head text-[1rem] font-bold text-ink">Office Hours</h3>
          <div className="mt-4 divide-y divide-line">
            {hours.map(([day, time]) => (
              <div key={day} className="flex items-center justify-between py-2.5 text-[13.5px]">
                <span className="text-body">{day}</span>
                <span className="font-medium text-ink">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
