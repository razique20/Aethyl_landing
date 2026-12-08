"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/data/services";
import { buttonVariants, cn } from "@/components/ui";

/** Tabbed pillar explorer: pick a service, see what is included. */
export default function ServiceLoop() {
  const [active, setActive] = useState(0);
  const p = pillars[active];

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <p className="label">What we do</p>
          <h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-balance sm:text-5xl">
            Four services. <span className="hl">One partner.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground text-pretty">
            Not four firms to manage. One team that coordinates software, marketing, accounting and tax.
          </p>
        </div>

        <div role="tablist" aria-label="Services" className="mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl bg-muted p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pillars.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "whitespace-nowrap rounded-lg px-4 py-2.5 text-[14px] font-semibold transition-colors sm:px-5",
                i === active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="border-l-2 border-lime pl-6">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{p.description}</p>
            {p.partnerNote && <p className="mt-4 text-sm font-medium text-foreground">{p.partnerNote}</p>}
            <Link href={p.href ?? `/services#${p.id}`} className={buttonVariants({ size: "default", className: "mt-8" })}>
              Talk to us about {p.name.toLowerCase()}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {p.items.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-muted p-4 text-center text-[15px] font-medium transition-colors hover:bg-blue hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-muted p-4 text-center text-[15px] font-medium">{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
