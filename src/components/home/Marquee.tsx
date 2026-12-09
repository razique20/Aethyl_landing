const words = ["Software", "Marketing", "Accounting", "Tax", "Dashboards", "CRM systems", "Mobile apps", "Social media", "Bookkeeping", "VAT"];

/** Slow keyword band. Decorative; the same list is in the services section. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap font-display text-xl text-foreground/75 sm:text-3xl">
          <span className="px-6 sm:px-10">{w}</span>
          <span className="text-[0.7em] text-blue" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="What we do" className="overflow-hidden border-y border-border bg-white py-5 sm:py-7">
      <div data-marquee className="marquee marquee-slow">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
