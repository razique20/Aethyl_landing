"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight, Plus } from "lucide-react";
import Logo from "./Logo";
import { buttonVariants, cn } from "./ui";
import type { MenuArea, MenuTopic } from "@/data/menu";
import { AUDIT_CTA, EMAILS } from "@/lib/site";
import { haptic } from "@/lib/haptics";

const links = [
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const mobileLinks = [{ label: "Home", href: "/" }, ...links];

export default function Navbar({ menu, journal }: { menu: MenuArea[]; journal: MenuTopic[] }) {
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // Home opens on the hero, so the bar starts transparent and fills in on scroll.
  const overHero = false;

  // Close the mobile menu on navigation (state reset during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // Mobile reading-progress line, updated without re-rendering.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (href: string) =>
    cn(
      "link-draw py-1 text-[14px] transition-colors hover:text-foreground",
      pathname === href ? "text-foreground" : "text-muted-foreground"
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,color] duration-500",
        overHero
          ? "theme-dark border-b border-transparent !bg-transparent"
          : open
            ? // No backdrop-filter while open: it would make the header the containing
              // block for the fixed mobile sheet and squash it to the header's height.
              "border-b border-border bg-background"
            : scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-xl"
            : "border-b border-transparent bg-background"
      )}
    >
      <div
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-lime md:hidden"
      />
      <div className={cn("container-page relative z-10 flex h-[72px] items-center gap-8", open && "bg-background")}>
        <Logo variant={overHero ? "light" : "ink"} />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            <ServicesMegaMenu menu={menu} pathname={pathname} linkClass={linkClass("/services")} />
            {links.map((l) =>
              l.href === "/blog" ? (
                <JournalMegaMenu key={l.href} topics={journal} pathname={pathname} linkClass={linkClass("/blog")} />
              ) : (
              <li key={l.href}>
                <Link href={l.href} className={linkClass(l.href)}>
                  {l.label}
                </Link>
              </li>
              )
            )}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href={AUDIT_CTA.href}
            className={buttonVariants({ variant: "audit", size: "sm", className: "max-md:hidden" })}
          >
            {AUDIT_CTA.label}
          </Link>
          <button
            type="button"
            onClick={() => {
              haptic();
              setOpen((v) => !v);
            }}
            className="relative flex size-12 items-center justify-center bg-ink text-white ring-1 ring-white/15 transition-transform active:scale-90 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {/* Two-line burger that morphs into an X */}
            <span aria-hidden="true" className="relative block h-3 w-[18px]">
              <span
                className={cn(
                  "absolute left-0 h-[2px] w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-[2px] w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: full-screen off-white sheet with oversized links */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "theme-light fixed inset-0 overflow-y-auto transition-[opacity,visibility] duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pb-8 pt-[96px]">
          <p className="label flex items-center gap-3">
            <span className="mark !size-2" aria-hidden="true" />
            Menu
          </p>
          <ul className="mt-5 border-t">
            {mobileLinks.map((l, i) => (
              <Fragment key={l.href}>
              {i === 1 && (
                <li
                  className={cn(
                    "border-b transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  )}
                  style={{ transitionDelay: open ? "135ms" : "0ms" }}
                >
                  <MobileServicesTree menu={menu} onNavigate={() => setOpen(false)} />
                </li>
              )}
              <li
                className={cn(
                  "border-b transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                )}
                style={{ transitionDelay: open ? `${80 + (i + (i >= 1 ? 1 : 0)) * 55}ms` : "0ms" }}
              >
                {l.href === "/blog" ? (
                  <MobileJournalTree topics={journal} onNavigate={() => setOpen(false)} />
                ) : (
                <Link
                  href={l.href}
                  onClick={() => {
                    haptic();
                    setOpen(false);
                  }}
                  className="group flex items-center justify-between py-4 active:opacity-60"
                >
                  <span className="font-display text-[28px] leading-none">{l.label}</span>
                  <ArrowUpRight
                    className={cn(
                      "size-6 transition-colors",
                      pathname === l.href ? "text-blue" : "text-input"
                    )}
                    aria-hidden="true"
                  />
                </Link>
                )}
              </li>
              </Fragment>
            ))}
          </ul>

          <div
            className={cn(
              "mt-auto pt-10 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            )}
            style={{ transitionDelay: open ? "450ms" : "0ms" }}
          >
            <p className="mb-5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center text-sm text-muted-foreground">
              {EMAILS.map((e) => (
                <a key={e} href={`mailto:${e}`} className="hover:text-foreground">{e}</a>
              ))}
            </p>
            <Link
              href={AUDIT_CTA.href}
              onClick={() => setOpen(false)}
              className="flex h-14 w-full items-center justify-center gap-2 bg-blue text-[15px] font-medium text-white transition-transform active:scale-[0.97]"
            >
              {AUDIT_CTA.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop: three-level mega menu, Area › Service › City                */
/* ------------------------------------------------------------------ */

function ServicesMegaMenu({
  menu,
  pathname,
  linkClass,
}: {
  menu: MenuArea[];
  pathname: string;
  linkClass: string;
}) {
  const [open, setOpen] = useState(false);
  const [areaIdx, setAreaIdx] = useState(0);
  const [svcIdx, setSvcIdx] = useState(0);
  const area = menu[areaIdx];
  const svc = area?.services[svcIdx];

  // Close after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const pickArea = (i: number) => {
    setAreaIdx(i);
    setSvcIdx(0);
  };

  return (
    <li
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <span className="flex items-center gap-1">
        <Link href="/services" className={linkClass}>
          Services
        </Link>
        <button
          type="button"
          aria-label="Show services menu"
          aria-expanded={open}
          aria-controls="services-mega"
          onClick={() => setOpen((v) => !v)}
          className="text-muted-foreground hover:text-foreground"
        >
          <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </span>

      <div
        id="services-mega"
        className={cn(
          "absolute inset-x-0 top-full pt-3 transition-[opacity,visibility,transform] duration-300",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        )}
      >
        <div className="mx-5 grid grid-cols-[minmax(175px,250px)_minmax(190px,270px)_minmax(0,1fr)] max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border bg-popover shadow-[0_24px_60px_-20px_rgba(10,10,11,0.25)] lg:mx-8">
          {/* Level 1: areas */}
          <div className="bg-foreground p-3 text-background">
            <p className="px-3 pb-2 pt-1 text-[11px] font-semibold tracking-wide text-background/50">What we do</p>
            <ul>
              {menu.map((a, i) => (
                <li key={a.id}>
                  <Link
                    href={a.href}
                    onMouseEnter={() => pickArea(i)}
                    onFocus={() => pickArea(i)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-3 transition-colors",
                      i === areaIdx ? "bg-white/10" : "hover:bg-white/5"
                    )}
                  >
                    <span>
                      <span className="block text-[16px] font-semibold">{a.label}</span>
                      <span className="block text-[12px] text-background/55">{a.services.length} services</span>
                    </span>
                    <ChevronRight className={cn("size-4", i === areaIdx ? "text-lime" : "text-background/30")} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-2 flex items-center gap-2 px-3 py-2 text-[13px] text-background/60 hover:text-lime"
            >
              All services <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Level 2: services in the area */}
          <div className="border-r p-3">
            <p className="px-3 pb-2 pt-1 text-[11px] font-semibold tracking-wide text-subtle">{area?.id === "uae-partner-services" ? "Partner service groups" : `${area?.label} services`}</p>
            <ul>
              {area?.services.map((s, i) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    onMouseEnter={() => setSvcIdx(i)}
                    onFocus={() => setSvcIdx(i)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2.5 text-[14.5px] transition-colors",
                      i === svcIdx ? "bg-accent font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {s.label}
                    {s.items.length > 0 && (
                      <ChevronRight className={cn("size-3.5", i === svcIdx ? "text-blue" : "text-subtle")} aria-hidden="true" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            {area?.partner && <p className="mt-3 px-3 text-[12px] text-subtle">{area.partner}</p>}
          </div>

          {/* Level 3: cities for the service */}
          <div className="p-6">
            {svc && (
              <>
                {svc.items.length > 0 && (
                  <p className="text-[11px] font-semibold tracking-wide text-subtle">
                    {area.id === "uae-partner-services" ? "Explore the services" : `Specialist ${svc.label.toLowerCase()} services`}
                  </p>
                )}
                <ul className="mt-3 grid grid-cols-2 gap-1">
                  {svc.items.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className="group flex gap-2.5 rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-accent"
                      >
                        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-subtle group-hover:text-blue" aria-hidden="true" />
                        <span>
                          <span className="block text-[14px] font-semibold leading-tight">{c.label}</span>
                          <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-muted-foreground">{c.tagline}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={svc.href}
                  className="mt-5 inline-flex items-center gap-2 rounded-sm bg-blue px-4 py-2.5 text-[13px] font-medium text-white hover:bg-blue/90"
                >
                  {svc.label} overview <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile: nested accordions                                           */
/* ------------------------------------------------------------------ */

const summaryReset = "cursor-pointer list-none [&::-webkit-details-marker]:hidden";

function MobileServicesTree({ menu, onNavigate }: { menu: MenuArea[]; onNavigate: () => void }) {
  const go = () => {
    haptic();
    onNavigate();
  };
  return (
    <details className="group/s">
      <summary className={cn(summaryReset, "flex items-center justify-between py-4 active:opacity-60")}>
        <span className="font-display text-[28px] leading-none">Services</span>
        <Plus className="size-6 text-input transition-transform duration-300 group-open/s:rotate-45 group-open/s:text-blue" aria-hidden="true" />
      </summary>
      <div className="pb-4">
        <Link href="/services" onClick={go} className="mb-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-blue">
          All services <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
        <ul className="space-y-2">
          {menu.map((a) => (
            <li key={a.id}>
              <details className="group/a rounded-xl bg-white">
                <summary className={cn(summaryReset, "flex items-center justify-between px-4 py-3.5")}>
                  <span>
                    <span className="block text-[17px] font-semibold">{a.label}</span>
                    <span className="block text-[12px] text-subtle">{a.services.length} services</span>
                  </span>
                  <ChevronDown className="size-4 text-subtle transition-transform group-open/a:rotate-180" aria-hidden="true" />
                </summary>
                <div className="border-t px-2 pb-2 pt-1">
                  <Link href={a.href} onClick={go} className="flex items-center justify-between px-2 py-2.5 text-[14px] font-medium text-blue">
                    {a.label} overview <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <ul>
                    {a.services.map((s) => (
                      <li key={s.href} className="border-t border-border/60">
                        {s.items.length === 0 ? (
                          <Link href={s.href} onClick={go} className="flex items-center justify-between px-2 py-3 text-[15px]">
                            {s.label}<ArrowUpRight className="size-3.5 text-blue" aria-hidden="true" />
                          </Link>
                        ) : (
                        <details className="group/v">
                          <summary className={cn(summaryReset, "flex items-center justify-between px-2 py-3 text-[15px]")}>
                            {s.label}
                            <ChevronDown className="size-3.5 text-subtle transition-transform group-open/v:rotate-180" aria-hidden="true" />
                          </summary>
                          <div className="px-2 pb-3">
                            <Link
                              href={s.href}
                              onClick={go}
                              className="mb-2 flex items-center justify-between rounded-lg bg-foreground px-3 py-2.5 text-[13px] font-medium text-background"
                            >
                              {s.label} overview <ArrowUpRight className="size-3.5 text-lime" aria-hidden="true" />
                            </Link>
                            <ul>
                              {s.items.map((c) => (
                                <li key={c.href}>
                                  <Link
                                    href={c.href}
                                    onClick={go}
                                    className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 active:bg-accent"
                                  >
                                    <span>
                                      <span className="block text-[14px] font-medium">{c.label}</span>
                                      <span className="block text-[12px] text-subtle">{c.tagline}</span>
                                    </span>
                                    <ArrowUpRight className="size-3.5 shrink-0 text-blue" aria-hidden="true" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </details>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* Journal: Topic › Article › preview                                  */
/* ------------------------------------------------------------------ */

function JournalMegaMenu({
  topics,
  pathname,
  linkClass,
}: {
  topics: MenuTopic[];
  pathname: string;
  linkClass: string;
}) {
  const [open, setOpen] = useState(false);
  const [topicIdx, setTopicIdx] = useState(0);
  const [postIdx, setPostIdx] = useState(0);
  const topic = topics[topicIdx];
  const post = topic?.posts[postIdx];

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <li
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <span className="flex items-center gap-1">
        <Link href="/blog" className={linkClass}>
          Journal
        </Link>
        <button
          type="button"
          aria-label="Show journal menu"
          aria-expanded={open}
          aria-controls="journal-mega"
          onClick={() => setOpen((v) => !v)}
          className="text-muted-foreground hover:text-foreground"
        >
          <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </span>

      <div
        id="journal-mega"
        className={cn(
          "absolute inset-x-0 top-full pt-3 transition-[opacity,visibility,transform] duration-300",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        )}
      >
        <div className="mx-5 grid grid-cols-[minmax(170px,230px)_minmax(0,1fr)_minmax(205px,340px)] max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border bg-popover shadow-[0_24px_60px_-20px_rgba(10,10,11,0.25)] lg:mx-8">
          {/* Level 1: topics */}
          <div className="bg-foreground p-3 text-background">
            <p className="px-3 pb-2 pt-1 text-[11px] font-semibold tracking-wide text-background/50">Topics</p>
            <ul>
              {topics.map((t, i) => (
                <li key={t.id}>
                  <Link
                    href={t.href}
                    onMouseEnter={() => {
                      setTopicIdx(i);
                      setPostIdx(0);
                    }}
                    onFocus={() => {
                      setTopicIdx(i);
                      setPostIdx(0);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-3 text-left transition-colors",
                      i === topicIdx ? "bg-white/10" : "hover:bg-white/5"
                    )}
                  >
                    <span>
                      <span className="block text-[15px] font-semibold">{t.label}</span>
                      <span className="block text-[12px] text-background/55">{t.blurb}</span>
                    </span>
                    <ChevronRight className={cn("size-4 shrink-0", i === topicIdx ? "text-lime" : "text-background/30")} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog" className="mt-2 flex items-center gap-2 px-3 py-2 text-[13px] text-background/60 hover:text-lime">
              All articles <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Level 2: articles */}
          <div className="border-r p-3">
            <Link href={topic?.href ?? "/blog"} className="flex items-center justify-between px-3 pb-2 pt-1 text-[11px] font-semibold tracking-wide text-subtle hover:text-blue">
              All {topic?.posts.length} {topic?.label.toLowerCase()} articles
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
            <ul>
              {topic?.posts.map((p, i) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    onMouseEnter={() => setPostIdx(i)}
                    onFocus={() => setPostIdx(i)}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-[14.5px] leading-snug transition-colors",
                      i === postIdx ? "bg-accent font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {p.label}
                    <ChevronRight className={cn("mt-0.5 size-3.5 shrink-0", i === postIdx ? "text-blue" : "text-subtle")} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Level 3: preview */}
          <div className="p-5">
            {post && (
              <>
                <Link href={post.href} className="group block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.image} alt="" className="aspect-[16/9] w-full rounded-xl object-cover" loading="lazy" />
                  <p className="mt-3 text-[12px] text-subtle">
                    {post.tag} · {post.readTime}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold leading-snug group-hover:text-blue">{post.label}</p>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </Link>
                {post.service && (
                  <Link
                    href={post.service.href}
                    className="mt-4 inline-flex items-center gap-2 rounded-sm bg-blue px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-blue/90"
                  >
                    Related: {post.service.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function MobileJournalTree({ topics, onNavigate }: { topics: MenuTopic[]; onNavigate: () => void }) {
  const go = () => {
    haptic();
    onNavigate();
  };
  return (
    <details className="group/j">
      <summary className={cn(summaryReset, "flex items-center justify-between py-4 active:opacity-60")}>
        <span className="font-display text-[28px] leading-none">Journal</span>
        <Plus className="size-6 text-input transition-transform duration-300 group-open/j:rotate-45 group-open/j:text-blue" aria-hidden="true" />
      </summary>
      <div className="pb-4">
        <Link href="/blog" onClick={go} className="mb-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-blue">
          All articles <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
        <ul className="space-y-2">
          {topics.map((t) => (
            <li key={t.id}>
              <details className="group/t rounded-xl bg-white">
                <summary className={cn(summaryReset, "flex items-center justify-between px-4 py-3.5")}>
                  <span>
                    <span className="block text-[17px] font-semibold">{t.label}</span>
                    <span className="block text-[12px] text-subtle">{t.posts.length} articles</span>
                  </span>
                  <ChevronDown className="size-4 text-subtle transition-transform group-open/t:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="border-t px-2 pb-2">
                  <li className="border-b border-border/60">
                    <Link href={t.href} onClick={go} className="flex items-center justify-between px-2 py-3 text-[14px] font-medium text-blue">
                      All {t.label.toLowerCase()} articles <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                  {t.posts.map((p) => (
                    <li key={p.href} className="border-b border-border/60 last:border-0">
                      <Link href={p.href} onClick={go} className="flex items-center gap-3 px-2 py-3 active:opacity-60">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt="" className="size-12 shrink-0 rounded-lg object-cover" loading="lazy" />
                        <span>
                          <span className="block text-[14.5px] font-medium leading-snug">{p.label}</span>
                          <span className="block text-[12px] text-subtle">{p.readTime}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
