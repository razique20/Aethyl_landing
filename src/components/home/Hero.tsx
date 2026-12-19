import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui";
import { pillars } from "@/data/services";
import { AUDIT_CTA } from "@/lib/site";
import HeroGlobe from "./HeroGlobe";

// Seasonal homepage art only. Keep the normal heading, CTAs and offers in place.
const SEASON: "christmas" | "new-year" = "christmas";

function SeasonalPanel({ season, layout }: { season: "christmas" | "new-year"; layout: "mobile" | "desktop" }) {
  const christmas = season === "christmas";
  return (
    <div className={`relative isolate min-h-[110px] overflow-hidden rounded-xl border border-white/10 bg-blue-deep px-5 py-4 text-white sm:px-6 sm:py-5 ${layout === "mobile" ? "mb-8 lg:hidden" : "mb-5 hidden lg:block"}`} data-seasonal-panel={season}>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[45%]" aria-hidden="true">
        <Image src={christmas ? "/aethyl-christmas-2026.webp" : "/aethyl-new-year-2027.webp"} alt="" fill sizes="(min-width: 1024px) 260px, 180px" className="object-cover object-[63%_42%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-deep via-blue-deep/20 to-transparent" />
      </div>
      <div className="relative z-10 max-w-[64%]">
        <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-lime">
          {christmas ? "Christmas at Aethyl" : "New Year at Aethyl"}
        </p>
        <p className="mt-1 text-[17px] font-semibold leading-tight sm:text-xl">
          {christmas ? "Merry Christmas" : "Happy New Year"}
        </p>
        <Link href={christmas ? "/christmas" : "/new-year"} className="mt-1 inline-flex min-h-9 items-center gap-1.5 rounded-sm text-[12px] font-semibold leading-snug text-white underline decoration-white/60 underline-offset-4 hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime">
          {christmas ? "Christmas checklist" : "New Year planning guide"}
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden" data-aethyl-season={SEASON}>
      <style>{`body:has([data-aethyl-season]) header:has(nav[aria-label="Main"])::after {
        content: ""; position: absolute; z-index: 11; pointer-events: none;
        inset: auto 0 0; height: 2px;
        background: linear-gradient(90deg, #1b34c0 0%, #1b34c0 72%, #d4ff3f 72%, #d4ff3f 100%);
      }`}</style>
      <div className="container-page grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div>
          <SeasonalPanel season={SEASON} layout="mobile" />
          <p className="rise label">Global digital studio and business partner</p>
          <h1 className="rise mt-5 max-w-[16ch] font-display text-[28px] leading-[1.08] text-balance sm:text-[56px] lg:text-[64px]" style={{ animationDelay: "80ms" }}>
            Every service a growing business needs. <em>One partner.</em>
          </h1>
          <p className="rise mt-7 max-w-xl text-[16px] sm:text-lg leading-relaxed text-muted-foreground text-pretty" style={{ animationDelay: "180ms" }}>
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

        <div className="rise relative mx-auto w-full max-w-[460px] lg:max-w-none" style={{ animationDelay: "200ms" }}>
          <SeasonalPanel season={SEASON} layout="desktop" />
          <HeroGlobe />
        </div>
      </div>

      <nav aria-label="Service pillars" className="container-page pb-16 sm:pb-20">
        <ol className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.id}>
              <Link
                href={p.href ?? `/services#${p.id}`}
                className="group flex h-full flex-col justify-between gap-10 rounded-lg bg-muted p-5 transition-colors hover:bg-foreground hover:text-background sm:p-6"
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
