export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface pb-24 pt-10 lg:pb-10">
      <div className="container-x flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-white font-head">
            L
          </span>
          <span className="font-head text-[14px] font-bold text-ink">
            Lumière Dermatology &amp; Aesthetics
          </span>
        </div>
        <p className="text-[12px] text-muted">
          © {new Date().getFullYear()} Lumière Dermatology &amp; Aesthetics. Scottsdale, AZ. Demo site — not a real medical practice.
        </p>
      </div>
    </footer>
  );
}
