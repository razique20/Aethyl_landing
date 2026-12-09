import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel, buttonVariants } from "@/components/ui";
import { AUDIT_CTA } from "@/lib/site";

const principles = [
  { title: "One point of contact", text: "One team coordinates the work, so you are not managing a developer, an agency and an accountant on your own." },
  { title: "Partners where it counts", text: "Accounting and tax are delivered with trusted partners. We coordinate the work and stay your point of contact." },
  { title: "We stay on", text: "We support what we deliver and adjust it as your business grows, instead of handing it over and leaving." },
];

/** Dark rounded feature card, the one dark band on the page before the footer. */
export default function OnePartner() {
  return (
    <section id="about" className="bg-foreground py-16 sm:py-24">
      <div className="container-page">
        <div className="theme-dark rounded-3xl border border-white/10 bg-soft p-8 sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <SectionLabel index="02">About Aethyl Global</SectionLabel>
              <h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-balance sm:text-5xl">
                A business services company for <span className="hl text-white">growing businesses</span>.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Clients across the Middle East, India, Europe and the Americas. Our team works remotely, so location is never a limit.
              </p>
              <Link href={AUDIT_CTA.href} className={buttonVariants({ variant: "audit", size: "lg", className: "mt-8" })}>
                {AUDIT_CTA.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:self-center">
              {principles.map((p, i) => (
                <li key={p.title} className={i === 0 ? "rounded-2xl bg-lime p-6 text-ink" : "rounded-2xl bg-white/[0.06] p-6"}>
                  <span className={i === 0 ? "text-[13px] tabular-nums text-ink/60" : "text-[13px] tabular-nums text-subtle"}>0{i + 1}</span>
                  <h3 className="mt-6 text-lg lg:mt-3 font-semibold leading-snug">{p.title}</h3>
                  <p className={i === 0 ? "mt-3 text-[15px] leading-relaxed text-ink/75" : "mt-3 text-[15px] leading-relaxed text-muted-foreground"}>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
