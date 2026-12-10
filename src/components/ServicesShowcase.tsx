import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionLabel, buttonVariants, cn } from "./ui";
import { pillars } from "@/data/services";
import { AUDIT_CTA } from "@/lib/site";

/** Which contact-form option each pillar's call button pre-selects. */
const formNeed: Record<string, string | undefined> = {
  software: undefined,
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "Tax (UAE)",
};

function callHref(id: string) {
  const params = new URLSearchParams({ from: `home-services-${id}` });
  const need = formNeed[id];
  if (need) params.set("need", need);
  return `${AUDIT_CTA.href}?${params}`;
}

/**
 * Homepage services as a pinned horizontal tour. With GSAP (see Motion.tsx,
 * [data-hscroll]) the section holds the screen while vertical scrolling slides
 * the four services past, snapping to each one; the tabs show where you are
 * and jump straight to a service. Without JavaScript, or with reduced motion,
 * it is a plain swipeable rail, and the tabs are in-page links.
 */
export default function ServicesShowcase({ index = "01" }: { index?: string }) {
  // Outer div: React's node, so GSAP's pin-spacer can wrap the section safely.
  return (
    <div>
      <section
        id="services"
        data-hscroll
        aria-label="Services"
        className="relative overflow-hidden border-t"
      >
        <div className="flex h-[100svh] min-h-[660px] flex-col pt-[84px] pb-6 sm:pt-[96px] lg:pb-10">
          {/* Header: title, tabs and progress */}
          <div className="container-page">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <SectionLabel index={index} className="mb-4">
                  Services
                </SectionLabel>
                <h2
                  data-split
                  className="font-display text-[26px] uppercase leading-[0.98] sm:text-5xl lg:text-[56px]"
                >
                  Four services. <em>One partner.</em>
                </h2>
              </div>
              <p className="hidden items-center gap-2 text-[13px] text-muted-foreground lg:flex">
                <span className="mark !size-1.5" aria-hidden="true" />
                Keep scrolling to explore each service
              </p>
            </div>

            <nav aria-label="Jump to a service" className="mt-5 sm:mt-7">
              <ol className="grid grid-cols-4 border-b">
                {pillars.map((p, i) => (
                  <li key={p.id}>
                    <a
                      href={`#svc-${p.id}`}
                      data-hscroll-tab={i}
                      className="group flex flex-col gap-1 py-3 pr-2 text-left transition-colors aria-[current=true]:text-foreground sm:flex-row sm:items-baseline sm:gap-3"
                    >
                      <span className="text-[11px] tabular-nums text-subtle sm:text-[13px]">
                        0{i + 1}
                      </span>
                      <span className="truncate text-[13px] font-medium text-muted-foreground transition-colors group-hover:text-foreground group-aria-[current=true]:text-foreground sm:text-[15px]">
                        {p.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="h-[2px] bg-border">
                <div
                  data-hscroll-progress
                  className="h-full origin-left bg-mark"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </nav>
          </div>

          {/* The track */}
          <div
            data-hscroll-track
            className="mt-5 flex min-h-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mt-8 sm:gap-4 sm:px-8 lg:px-[max(32px,calc((100vw_-_1240px)/2_+_32px))] [&::-webkit-scrollbar]:hidden"
          >
            {pillars.map((p, i) => {
              const featured = p.id === "software";
              return (
                <article
                  key={p.id}
                  id={`svc-${p.id}`}
                  data-hscroll-panel
                  className={cn(
                    "relative flex w-[86vw] shrink-0 snap-start flex-col overflow-hidden border p-6 sm:w-[68vw] sm:p-8 lg:w-[min(880px,64vw)] lg:p-10",
                    featured
                      ? "theme-blue cut-tr border-transparent"
                      : "bg-card",
                  )}
                >
                  {/* Big outlined number drifting behind the content */}
                  <span
                    data-hs-num
                    aria-hidden="true"
                    className="font-display pointer-events-none absolute -bottom-6 right-2 text-[150px] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-border)] sm:text-[220px] lg:-bottom-10 lg:text-[300px]"
                  >
                    0{i + 1}
                  </span>

                  <div className="relative grid h-full min-h-0 gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
                    <div className="flex min-h-0 flex-col">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] tabular-nums text-muted-foreground">
                          0{i + 1} / 04
                        </span>
                        {p.partnerNote && (
                          <span className="border border-input px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                            With partners
                          </span>
                        )}
                      </div>
                      <h3 className="font-display mt-6 text-[28px] uppercase leading-none sm:text-6xl lg:mt-auto lg:text-7xl">
                        {p.name}
                      </h3>
                      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                        {p.description}
                      </p>
                      <div className="mt-6 hidden flex-wrap gap-3 lg:flex">
                        <Link
                          data-magnetic
                          href={callHref(p.id)}
                          className={buttonVariants({
                            variant: featured ? "default" : "audit",
                            size: "lg",
                          })}
                        >
                          Talk to us about {p.name.toLowerCase()}
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="flex min-h-0 flex-col">
                      <p className="label">What&apos;s included</p>
                      <ul className="mt-3 border-t">
                        {p.items.map((item) => (
                          <li
                            key={item.label}
                            data-hs-item
                            className="border-b"
                          >
                            {item.href ? (
                              <Link
                                href={item.href}
                                className="group flex items-center justify-between gap-4 py-2.5 text-[15px] font-medium sm:py-3"
                              >
                                {item.label}
                                <ArrowUpRight
                                  className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            ) : (
                              <span className="block py-2.5 text-[15px] sm:py-3">
                                {item.label}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                      {p.href && (
                        <Link
                          href={p.href}
                          className="group mt-4 inline-flex items-center gap-2 self-start text-[14px] font-medium text-foreground"
                        >
                          <span className="link-draw">
                            Explore {p.name.toLowerCase()}
                          </span>
                          <ArrowRight
                            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                      {/* Phones and tablets: the call button sits at the foot of the card */}
                      <Link
                        href={callHref(p.id)}
                        className={buttonVariants({
                          variant: featured ? "default" : "audit",
                          size: "lg",
                          className: "mt-auto w-full lg:hidden",
                        })}
                      >
                        Talk to us about {p.name.toLowerCase()}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Last stop: for visitors who still aren't sure */}
            <article
              data-hscroll-panel
              className="theme-light relative flex w-[86vw] shrink-0 snap-start flex-col justify-between overflow-hidden p-6 sm:w-[68vw] sm:p-8 lg:w-[min(620px,46vw)] lg:p-10"
            >
              <span className="label flex items-center gap-3">
                <span className="mark !size-2" aria-hidden="true" />
                Not sure where to start?
              </span>
              <div>
                <p className="font-display text-[28px] uppercase leading-[0.98] sm:text-5xl">
                  One call covers <em>all four.</em>
                </p>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                  Tell us how your business runs. We&apos;ll tell you what to
                  tackle first, with a rough scope and budget. Free, 30 minutes,
                  no obligation.
                </p>
                <Link
                  data-magnetic
                  href={`${AUDIT_CTA.href}?from=home-services-unsure`}
                  className={buttonVariants({
                    variant: "audit",
                    size: "lg",
                    className: "mt-7 w-full sm:w-auto",
                  })}
                >
                  {AUDIT_CTA.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  data-open-finder
                  className="mt-4 block text-[14px] text-muted-foreground underline decoration-1 underline-offset-4 hover:text-foreground"
                >
                  Or answer 2 quick questions to find your service
                </button>
              </div>
            </article>
            {/* keeps the last card off the right edge in rail mode */}
            <span aria-hidden="true" className="w-1 shrink-0" />
          </div>
        </div>
      </section>
    </div>
  );
}
