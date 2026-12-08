import { SectionHeading } from "@/components/ui";

const owners = [
  "Plain-language scope, timeline and quote before any commitment",
  "One point of contact for software, marketing, accounting and tax",
  "Weekly releases you can see, not technical reports",
  "UAE corporate tax and VAT handled with trusted tax partners",
];

const technical = [
  "Cross-platform mobile apps in React Native or Flutter, with backend and admin panel",
  "Dashboards and CRMs connected to your existing databases, APIs and tools",
  "Workflow automation and AI agents with human approval steps",
  "Web apps, internal tools and API integrations built to your spec",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
          <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-mark" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Two readers, one page: outcomes for business owners, depth for technical teams. */
export default function Audience() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          label="Who it's for"
          index="03"
          title={
            <>
              Clear for owners. <em>Detailed for engineers.</em>
            </>
          }
          description="Whether you run the business or the tech, you get the level of detail you need."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[28px] bg-card p-8 sm:p-10">
            <p className="label">For business owners</p>
            <h3 className="font-display mt-3 text-2xl font-bold sm:text-3xl">Outcomes, in plain language</h3>
            <List items={owners} />
          </div>
          <div className="rounded-[28px] border p-8 sm:p-10">
            <p className="label">For technical teams</p>
            <h3 className="font-display mt-3 text-2xl font-bold sm:text-3xl">The technical detail</h3>
            <List items={technical} />
          </div>
        </div>
      </div>
    </section>
  );
}
