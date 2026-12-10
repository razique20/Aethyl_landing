import { SectionHeading } from "./ui";
import { processSteps } from "@/data/services";
import RailProgress from "./RailProgress";

export default function Process({ index = "04" }: { index?: string }) {
  // GSAP pins the <section> by wrapping it in a spacer element. The outer div
  // is the node React owns and removes on navigation, so the extra wrapper
  // never confuses React's DOM bookkeeping.
  return (
    <div>
      <section
        id="process"
        data-pin-steps
        className="border-t py-16 sm:py-32 lg:py-24"
      >
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              label="Process"
              index={index}
              title={
                <>
                  How we <em>work</em>
                </>
              }
              description="No long discovery phase. A free call, a clear quote, then work you can see."
            />
          </div>

          <div className="relative min-w-0">
            {/* Desktop: a lime rule that fills as the steps scroll past */}
            <span
              data-steps-line
              aria-hidden="true"
              className="absolute -left-8 top-0 hidden h-full w-[2px] origin-top bg-mark lg:block xl:-left-10"
            />
            {/* Phones: swipeable step cards. Desktop: a numbered list. */}
            <ol
              id="process-rail"
              data-steps
              data-rail-focus
              className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:p-0 [&::-webkit-scrollbar]:hidden"
            >
              {processSteps.map((step, i) => (
                <li
                  key={step.title}
                  data-reveal
                  data-reveal-delay={i * 80}
                  className="relative flex w-[80%] shrink-0 snap-start flex-col justify-between gap-10 border bg-card p-6 sm:w-[55%] lg:grid lg:w-auto lg:grid-cols-[120px_1fr] lg:gap-4 lg:border-0 lg:border-b lg:bg-transparent lg:px-0 lg:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] top-9 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-mark bg-background text-[10px] font-bold text-mark lg:flex xl:-left-[49px]"
                  >
                    &#10003;
                  </span>
                  <span className="step-num font-display text-5xl font-bold leading-none text-subtle [.is-active_&]:translate-x-1.5 [.is-active_&]:text-mark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <RailProgress
              railId="process-rail"
              count={processSteps.length}
              className="mt-5 lg:hidden"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
