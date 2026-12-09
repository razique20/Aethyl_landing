import { Fragment } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "./ui";

type Crumb = { name: string; href: string };

/**
 * Inner-page header in the reference layout: small eyebrow, a large
 * semibold title (wrap the key phrase in <em> for the lime underline), a
 * short intro, actions, and an abstract visual on the right.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  visual,
  crumbs,
  current,
  children,
  className,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  /** Right-hand visual. Defaults to the lime and blue blob. Pass null for none. */
  visual?: React.ReactNode | null;
  crumbs?: Crumb[];
  current?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const art =
    visual === undefined ? (
      <div aria-hidden="true" className="relative mx-auto flex w-full max-w-[380px] items-center justify-center lg:max-w-[420px]">
        <div className="blob-3d w-[56%] sm:w-[78%]" />
      </div>
    ) : (
      visual
    );

  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="container-page pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="rise mb-10 text-[13px] text-subtle sm:mb-14">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-foreground">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              {crumbs.map((c) => (
                <Fragment key={c.href}>
                  <li>
                    <Link href={c.href} className="hover:text-foreground">{c.name}</Link>
                  </li>
                  <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
                </Fragment>
              ))}
              {current && (
                <li className="text-muted-foreground" aria-current="page">{current}</li>
              )}
            </ol>
          </nav>
        )}

        <div className={cn("grid items-center gap-12", art ? "lg:grid-cols-[1.15fr_0.85fr] lg:gap-16" : undefined)}>
          <div>
            <p className="rise label">{eyebrow}</p>
            <h1
              className="rise font-display mt-4 max-w-[18ch] text-[28px] leading-[1.1] text-balance sm:text-[52px] lg:text-[58px]"
              style={{ animationDelay: "80ms" }}
            >
              {title}
            </h1>
            {intro && (
              <div
                className="rise mt-6 max-w-xl text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground text-pretty"
                style={{ animationDelay: "160ms" }}
              >
                {intro}
              </div>
            )}
            {actions && (
              <div className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: "240ms" }}>
                {actions}
              </div>
            )}
            {children}
          </div>
          {art && (
            <div className="rise" style={{ animationDelay: "200ms" }}>
              {art}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
