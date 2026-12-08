const words = ["Software", "Marketing", "Accounting", "Tax", "Dashboards", "CRM systems", "Mobile apps", "Social media", "Bookkeeping", "VAT"];

/** Slow keyword band. Decorative; the same list is in the services section. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap text-2xl font-semibold tracking-tight text-foreground/80 sm:text-4xl">
          <span className="px-6 sm:px-10">{w}</span>
          <span className="mark !size-2 rounded-full sm:!size-2.5" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="What we do" className="overflow-hidden bg-soft py-6 sm:py-8">
      <div data-marquee className="marquee marquee-slow">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
