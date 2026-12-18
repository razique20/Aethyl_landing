import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { SectionLabel, buttonVariants } from "@/components/ui";
import { CONTACT } from "@/lib/site";

const samplePages = [
  {
    name: "Home",
    heading: "Make room for better work.",
    description: "Office layout and fit-out planning for small teams moving into a new space.",
    action: "Tell us about your space",
  },
  {
    name: "Services",
    heading: "Plan your office before the build.",
    description: "Choose a layout review, a furniture plan, or a fit-out brief for your contractor.",
    action: "Ask about a layout review",
  },
  {
    name: "Contact",
    heading: "Tell us about your office.",
    description: "Share your team size, move date, and what you need the space to do.",
    action: "Send an enquiry",
  },
];

const pipeline = [
  { stage: "New enquiry", deal: "Office fit-out enquiry", owner: "Sam", next: "Reply today" },
  { stage: "Qualified", deal: "Meeting room redesign", owner: "Alex", next: "Confirm scope tomorrow" },
  { stage: "Quote sent", deal: "Studio layout plan", owner: "Jo", next: "Follow up in 3 days" },
];

function ScopeList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-foreground sm:text-[15px]">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check className="mt-0.5 size-4 shrink-0 text-mark" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function CallRequest({ offer, prompt }: { offer: string; prompt: string }) {
  const subject = encodeURIComponent(`Free call request: ${offer}`);
  const body = encodeURIComponent(`Hi Aethyl team,\n\nI'd like to request a free 30-minute call about the ${offer}.\n\n${prompt}\n\nMy time zone and preferred times:\n`);
  return (
    <div className="mt-6">
      <a
        href={`mailto:${CONTACT.email}?subject=${subject}&body=${body}`}
        className={buttonVariants({ variant: "audit", size: "lg", className: "w-full sm:w-auto" })}
        aria-label={`Request a free call about the ${offer} by email`}
      >
        Request a free call <ArrowUpRight aria-hidden="true" />
      </a>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Opens your email app. No obligation. You can also email{" "}
        <a href={`mailto:${CONTACT.email}?subject=${subject}&body=${body}`} className="underline underline-offset-2">
          {CONTACT.email}
        </a>{" "}directly.
      </p>
    </div>
  );
}

export default function StarterOffers() {
  return (
    <>
      <section id="website-launch-package" aria-labelledby="website-launch-heading" data-cta-zone className="scroll-mt-20 py-14 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <SectionLabel>For businesses launching a site</SectionLabel>
            <h2 id="website-launch-heading" className="font-display mt-4 text-[32px] leading-[1.1] text-balance sm:text-[46px]">
              Website <em>launch package</em>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              A small website that explains what you do and gives customers a clear way to enquire.
            </p>
            <ScopeList items={[
              "Three mobile-friendly pages: Home, Services and Contact",
              "An enquiry form and a clear way to get in touch on each page",
              "A handover so your team knows how to update the site",
            ]} />
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Send us your current website address, or tell us if you&apos;re starting from scratch.
            </p>
            <CallRequest offer="website launch package" prompt="My current website address (or starting from scratch):" />
          </div>
          <div className="rounded-3xl border bg-soft p-4 sm:p-7">
            <p className="label">Three-page website sample</p>
            <p className="mt-2 text-lg font-semibold">Example: an office design studio</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Fictional business. Open each page to see the layout.</p>
            <div className="mt-5 grid gap-2.5">
              {samplePages.map((item, index) => (
                <details key={item.name} name="aethyl-website-sample" open={index === 0} className="group rounded-xl border bg-card">
                  <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue [&::-webkit-details-marker]:hidden">
                    <span className="text-xs tabular-nums text-blue" aria-hidden="true">0{index + 1}</span>
                    {item.name}
                    <ChevronDown className="ml-auto size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                  </summary>
                  <div className="border-t px-4 py-4 sm:px-5">
                    <p className="font-display text-2xl leading-tight">{item.heading}</p>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    {item.name === "Contact" && (
                      <ul className="mt-4 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2" aria-label="Example enquiry form fields">
                        {["Work email", "Team size", "Move date", "What you need"].map((field) => (
                          <li key={field} className="rounded-md border p-2.5">{field}</li>
                        ))}
                      </ul>
                    )}
                    <p className="mt-4 border-l-2 border-blue pl-2.5 text-xs font-medium text-blue">Example button: {item.action}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="lead-to-quote-crm-sprint" aria-labelledby="crm-sprint-heading" data-cta-zone className="theme-light scroll-mt-20 py-14 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <SectionLabel>For small sales teams</SectionLabel>
            <h2 id="crm-sprint-heading" className="font-display mt-4 text-[32px] leading-[1.1] text-balance sm:text-[46px]">
              Lead-to-quote <em>CRM sprint</em>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Give every enquiry an owner and a next step, from first contact to quote.
            </p>
            <ScopeList items={[
              "One shared pipeline with clear deal stages",
              "A named owner and next action for each lead",
              "Follow-up reminders so quotes don’t get forgotten",
            ]} />
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Which spreadsheet or CRM do you use now, and where do leads get missed?
            </p>
            <CallRequest offer="lead-to-quote CRM sprint" prompt={"What spreadsheet or CRM do you use now?\n\nWhere do leads get missed?"} />
          </div>
          <div className="rounded-3xl border bg-card p-4 sm:p-7">
            <p className="label">Sample sales pipeline</p>
            <p className="mt-2 text-lg font-semibold">From enquiry to quote</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Fictional leads, owners and follow-ups.</p>
            <ol className="mt-5 grid gap-2.5">
              {pipeline.map(({ stage, deal, owner, next }, index) => (
                <li key={stage} className="grid min-w-0 grid-cols-[2rem_1fr] gap-3 rounded-xl border bg-background p-3.5 sm:p-4">
                  <span className="inline-flex size-8 items-center justify-center rounded-md bg-blue text-xs font-semibold tabular-nums text-white" aria-hidden="true">0{index + 1}</span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-blue">{stage}</h3>
                    <p className="mt-1 text-sm font-semibold">{deal}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Owner: {owner} · Next: {next}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
