import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants, cn } from "./ui";
import { pillars } from "@/data/services";

const titles: Record<string, React.ReactNode> = {
  software: <>Software built around <em>how you work</em></>,
  marketing: <>Marketing that brings in <em>new enquiries</em></>,
  accounting: <>Books that are <em>always ready</em></>,
  tax: <>UAE tax, <em>handled on time</em></>,
};

const cols: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-3" };

/**
 * The four pillars as stacked "loop" sections, after the reference's
 * offering page: label, heading, description, then a row of service blocks
 * that each link through. Bands alternate white and light satin.
 */
export default function Pillars() {
  return (
    <div id="services">
      {pillars.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={cn("scroll-mt-20 py-14 sm:py-24", i % 2 === 0 ? "satin-light" : "bg-background")}
        >
          <div className="container-page">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16">
              <div>
                <p className="label flex items-center gap-3">
                  <span className="tabular-nums text-subtle">0{i + 1}</span>
                  {p.name}
                  {p.partnerNote && (
                    <span className="rounded-xs bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">With partners</span>
                  )}
                </p>
                <h2 data-split className="font-display mt-4 text-[26px] leading-[1.12] text-balance sm:text-[40px]">
                  {titles[p.id] ?? p.name}
                </h2>
              </div>
              <div>
                <p className="text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">{p.description}</p>
                {p.partnerNote && <p className="mt-3 text-[14px] font-medium">{p.partnerNote}</p>}
              </div>
            </div>

            <ul className={cn("mt-10 grid gap-3 sm:grid-cols-2", cols[p.items.length] ?? "lg:grid-cols-4")}>
              {p.items.map((item, j) => {
                const body = (
                  <>
                    <span className="text-[13px] tabular-nums text-subtle">0{j + 1}</span>
                    <span className="mt-8 block text-[18px] font-semibold leading-snug">{item.label}</span>
                    {item.href && (
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue">
                        Explore
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    )}
                  </>
                );
                const cls = "group flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-[border-color,box-shadow] duration-300";
                return (
                  <li key={item.label} data-reveal data-reveal-delay={j * 60}>
                    {item.href ? (
                      <Link href={item.href} className={cn(cls, "hover:border-foreground hover:shadow-[0_20px_50px_-30px_rgba(10,10,11,0.4)]")}>
                        {body}
                      </Link>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {p.href && (
              <Link href={p.href} className={buttonVariants({ variant: "default", className: "mt-8" })}>
                Explore {p.name.toLowerCase()}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
