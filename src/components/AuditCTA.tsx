import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "./ui";
import { AUDIT_CTA, CONTACT } from "@/lib/site";

const links = [
  { label: "Explore our services", href: "/services" },
  { label: "Get a free website audit", href: "https://audit.aethyl.com/?utm_source=aethyl.com&utm_medium=referral&utm_campaign=closing-cta", external: true },
  { label: "Read the journal", href: "/blog" },
];

/** Closing call to action: an ink satin band with a row of outlined links. */
export default function AuditCTA({ from = "closing-cta" }: { from?: string }) {
  return (
    <section data-cta-zone className="theme-dark satin-dark py-14 sm:py-28">
      <div className="container-page">
        <p className="label">Free 30-minute call</p>
        <h2 data-split className="font-display mt-4 max-w-[20ch] text-[26px] leading-[1.1] text-balance sm:text-[48px] lg:text-[56px]">
          Ready to build what your business <em>needs next?</em>
        </h2>
        <p className="mt-6 max-w-xl text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground">
          One call covers software, marketing, accounting and tax. We look at how your business runs and tell you
          what to tackle first. No cost, no obligation.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            data-magnetic
            href={`${AUDIT_CTA.href}?from=${from}`}
            className={buttonVariants({ variant: "audit", size: "lg" })}
          >
            {AUDIT_CTA.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          {links.map((l) =>
            l.external ? (
              <a key={l.href} href={l.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
                {l.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
                {l.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            )
          )}
        </div>

        <p className="mt-12 text-[15px] text-muted-foreground">
          Prefer email?{" "}
          <a href={`mailto:${CONTACT.email}`} className="font-semibold text-foreground underline-offset-4 hover:underline">
            {CONTACT.email}
          </a>{" "}
          or{" "}
          <a href={`mailto:${CONTACT.email2}`} className="font-semibold text-foreground underline-offset-4 hover:underline">
            {CONTACT.email2}
          </a>
        </p>
      </div>
    </section>
  );
}
