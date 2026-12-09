import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel, buttonVariants } from "@/components/ui";
import { AUDIT_CTA } from "@/lib/site";

const principles = [
  { title: "One point of contact", text: "One team coordinates the work, so you are not managing a developer, an agency and an accountant on your own." },
  { title: "Partners where it counts", text: "Accounting and tax are delivered with trusted partners. We coordinate the work and stay your point of contact." },
  { title: "We stay on", text: "We support what we deliver and adjust it as your business grows, instead of handing it over and leaving." },
];

/** Ink satin band with a glass panel of principles, after the reference's "promise" band. */
export default function OnePartner() {
  return (
    <section id="about" className="theme-dark satin-dark py-14 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <SectionLabel>About Aethyl Global</SectionLabel>
          <h2 data-split className="font-display mt-4 text-[28px] leading-[1.1] text-balance sm:text-[46px]">
            A business services company for <em>growing businesses.</em>
          </h2>
          <p className="mt-6 max-w-lg text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground">
            Clients across the Middle East, India, Europe and the Americas. Our team works remotely, so location is never a limit.
          </p>
          <Link href={`${AUDIT_CTA.href}?from=home-about`} className={buttonVariants({ variant: "audit", size: "lg", className: "mt-9" })}>
            {AUDIT_CTA.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Aethyl Global is built on three commitments:
          </p>
          <ol className="mt-5 divide-y divide-white/10">
            {principles.map((p, i) => (
              <li key={p.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                <span className="mt-1 text-lime" aria-hidden="true">›</span>
                <div>
                  <h3 className="text-[15.5px] sm:text-[17px] font-semibold leading-snug">
                    {i === 0 ? <span className="hl">{p.title}</span> : p.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
