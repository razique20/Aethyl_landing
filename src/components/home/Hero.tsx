import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui";
import { pillars } from "@/data/services";
import { AUDIT_CTA } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div>
          <p className="rise label">Global digital studio and business partner</p>
          <h1 className="rise mt-5 max-w-[16ch] text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[64px]" style={{ animationDelay: "80ms" }}>
            Every service a growing business needs. <span className="hl">One partner.</span>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty" style={{ animationDelay: "180ms" }}>
            Software, marketing, accounting and tax, with one point of contact instead of four separate firms.
            We build the software ourselves and deliver accounting and tax with trusted partners.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "260ms" }}>
            <Link href={AUDIT_CTA.href} className={buttonVariants({ variant: "audit", size: "lg" })}>
              {AUDIT_CTA.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="#services" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Explore our services
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <button
            type="button"
            data-open-finder
            className="rise group mt-8 inline-flex items-center gap-2 text-left text-[14px] text-muted-foreground transition-colors hover:text-foreground"
            style={{ animationDelay: "340ms" }}
          >
            <span className="mark !size-1.5 rounded-full" aria-hidden="true" />
            <span className="link-draw">Not sure what you need? Find your service in 20 seconds</span>
          </button>
        </div>

        <div className="rise relative mx-auto w-full max-w-[460px] lg:max-w-none" style={{ animationDelay: "200ms" }} aria-hidden="true">
          <div className="orb mx-auto w-[88%]" />
        </div>
      </div>

      <nav aria-label="Service pillars" className="container-page pb-16 sm:pb-20">
        <ol className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.id}>
              <Link
                href={p.href ?? `/services#${p.id}`}
                className="group flex h-full flex-col justify-between gap-10 rounded-2xl bg-muted p-5 transition-colors hover:bg-foreground hover:text-background sm:p-6"
              >
                <span className="text-[13px] tabular-nums text-subtle group-hover:text-background/60">0{i + 1}</span>
                <span className="flex items-end justify-between gap-2">
                  <span className="text-lg font-semibold leading-none sm:text-xl">{p.name}</span>
                  <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}
