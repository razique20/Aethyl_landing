import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import { buttonVariants } from "@/components/ui";
import { roles } from "@/data/careers";
import { applyHref } from "@/lib/apply";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Remote Jobs at Aethyl Global",
  description:
    "Join Aethyl Global, a remote business services company. Open roles: Full-stack Engineer, Graphic Designer and Automation Specialist. Email your CV to apply.",
  alternates: { canonical: "/careers" },
  openGraph: {
    url: "/careers",
    title: "Careers | Aethyl Global",
    description:
      "Remote roles at Aethyl Global: Full-stack Engineer, Graphic Designer and Automation Specialist.",
  },
};

const perks = [
  { title: "Fully remote", text: "Work from anywhere. Our team and clients span the Middle East, India, Europe and the Americas." },
  { title: "Real impact", text: "Your work is used by growing businesses every day, and you see the impact on how they run." },
  { title: "Small, senior team", text: "No layers of process. You talk to clients, own your work and learn across the whole stack." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Build what&apos;s <em>next</em> with us</>}
        intro="We're a remote business services company helping growing businesses with software, marketing, accounting and tax."
        actions={
          <Link href="#roles" className={buttonVariants({ size: "lg" })}>
            See open roles
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
      />

      <section id="roles" className="satin-light scroll-mt-20 py-14 sm:py-28">
        <div className="container-page">
          <h2 className="font-display mb-10 text-[28px] sm:text-[44px]">
            Open <em>roles</em>
          </h2>

          <ul className="space-y-3">
            {roles.map((role, i) => (
              <li key={role.slug} data-reveal data-reveal-delay={i * 80}>
                <Link
                  href={`/careers/${role.slug}`}
                  className="group flex items-start gap-4 rounded-xl border border-border bg-white p-6 transition-[border-color,transform,box-shadow] duration-300 hover:border-foreground hover:shadow-[0_20px_50px_-30px_rgba(10,10,11,0.4)] active:scale-[0.98] sm:items-center sm:gap-6 sm:p-8"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[22px] font-semibold leading-tight tracking-tight sm:text-[26px]">
                      {role.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                      {role.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {[role.team, role.type, role.location].map((t) => (
                        <span key={t} className="rounded-sm bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-sm border transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                    <span className="sr-only">View role</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t py-14 sm:py-28">
        <div className="container-page">
          <h2 data-reveal className="font-display text-[28px] sm:text-[44px]">
            Why <em>Aethyl</em>
          </h2>
          <ol className="mt-12 grid gap-3 sm:grid-cols-3">
            {perks.map((p, i) => (
              <li key={p.title} data-reveal data-reveal-delay={i * 100} className={i === 0 ? "rounded-xl bg-lime p-7 text-ink" : "rounded-xl border border-border p-7"}>
                <span className="text-[13px] tabular-nums text-subtle">0{i + 1}</span>
                <h3 className="mt-4 text-[16px] sm:text-lg font-medium">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-cta-zone className="theme-dark satin-dark py-14 sm:py-28">
        <div className="container-page">
          <h2 data-reveal className="font-display max-w-3xl text-[28px] leading-[1.1] sm:text-[48px]">
            Don&apos;t see your <em>role?</em>
          </h2>
          <p className="mt-6 max-w-lg text-[16px] sm:text-lg leading-relaxed text-muted-foreground">
            We&apos;re always glad to hear from talented people. Email your CV and tell us
            what you&apos;d like to work on.
          </p>
          <a href={applyHref()} className={buttonVariants({ variant: "audit", size: "lg", className: "mt-10 w-full sm:w-auto" })}>
            <Mail aria-hidden="true" />
            Email your CV to {CONTACT.email}
          </a>
        </div>
      </section>
    </>
  );
}
