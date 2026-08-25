export default function Nav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-surface/90 backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white font-head">
            L
          </span>
          <span className="font-head text-[17px] font-bold tracking-tight text-ink">
            Lumière <span className="font-normal text-muted">Dermatology</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          <a href="#services" className="text-[14px] font-medium text-body hover:text-primary">
            Services
          </a>
          <a href="#gallery" className="text-[14px] font-medium text-body hover:text-primary">
            Results
          </a>
          <a href="#team" className="text-[14px] font-medium text-body hover:text-primary">
            Our Team
          </a>
          <a href="#reviews" className="text-[14px] font-medium text-body hover:text-primary">
            Reviews
          </a>
          <a href="#faq" className="text-[14px] font-medium text-body hover:text-primary">
            FAQ
          </a>
          <a href="#location" className="text-[14px] font-medium text-body hover:text-primary">
            Visit
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="tel:+14802205519"
            className="hidden text-[14px] font-semibold text-ink sm:block"
          >
            (480) 220-5519
          </a>
          <a
            href="#book"
            className="rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-card transition hover:bg-primarydark"
          >
            Book Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
