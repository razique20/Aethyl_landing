"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/data/services";
import { SectionLabel, buttonVariants, cn } from "@/components/ui";

/**
 * Tabbed pillar explorer, after the reference's "loop" section: pick a
 * service, see what is included as a grid of chips, some lit in lime.
 */
export default function ServiceLoop() {
  const [active, setActive] = useState(0);
  const p = pillars[active];

  return (
    <section id="services" className="satin-light py-14 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel className="justify-center">What we do</SectionLabel>
          <h2 data-split className="font-display mt-4 text-[28px] leading-[1.12] text-balance sm:text-[44px]">
            Four services. <em>One partner.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground text-pretty">
            Not four firms to manage. One team that coordinates software, marketing, accounting and tax.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Services"
          className="mx-auto mt-10 grid w-full max-w-md grid-cols-4 gap-1 sm:flex sm:w-fit sm:max-w-full sm:justify-center sm:gap-2"
        >
          {pillars.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              type="button"
              id={`svc-tab-${x.id}`}
              aria-selected={i === active}
              aria-controls="svc-panel"
              onClick={() => setActive(i)}
              className={cn(
                "whitespace-nowrap rounded-sm px-1 py-2.5 text-[13px] font-semibold transition-colors sm:px-4 sm:text-[14px]",
                i === active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="svc-panel"
          aria-labelledby={`svc-tab-${p.id}`}
          className="mt-8 grid gap-10 rounded-3xl bg-white p-6 shadow-[0_30px_80px_-50px_rgba(10,10,11,0.35)] sm:p-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-0"
        >
          <div className="lg:border-r lg:border-lime lg:pr-10">
            <p className="label">{p.partnerNote ? "With trusted partners" : "Built in-house"}</p>
            <h3 className="font-display mt-2 text-[26px] leading-tight sm:text-[30px]">{p.name}</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">{p.description}</p>
            {p.partnerNote && <p className="mt-4 text-[14px] font-medium text-foreground">{p.partnerNote}</p>}
            <Link
              href={p.href ?? `/services#${p.id}`}
              className={buttonVariants({ variant: "default", className: "mt-8" })}
            >
              Explore {p.name.toLowerCase()}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 content-start gap-2 sm:grid-cols-3 lg:pl-10">
            {p.items.map((item, i) => {
              const lit = i % 3 === 0;
              const cls = cn(
                "flex aspect-[4/3] items-center justify-center p-4 text-center text-[14px] font-semibold leading-snug transition-colors",
                lit
                  ? "bg-[linear-gradient(135deg,#e4ff7a_0%,#d4ff3f_55%,#bfe835_100%)] text-ink"
                  : "bg-muted/60 text-foreground hover:bg-muted"
              );
              return (
                <li key={item.label}>
                  {item.href ? (
                    <Link href={item.href} className={cn(cls, "group relative")}>
                      {item.label}
                      <ArrowUpRight
                        className="absolute right-2.5 top-2.5 size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <span className={cls}>{item.label}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
