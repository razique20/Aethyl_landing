import Link from "next/link";
import Logo from "./Logo";
import { pillars } from "@/data/services";
import { blogs } from "@/data/blogs";
import { CONTACT, TAGLINE, EMAILS } from "@/lib/site";

const columns = [
  {
    title: "Services",
    links: [
      ...pillars.map((p) => ({ label: p.href ? `${p.name} services` : p.name, href: p.href ?? `/services#${p.id}` })),
      { label: "All services", href: "/services" },
      { label: "Free website audit", href: "https://audit.aethyl.com/?utm_source=aethyl.com&utm_medium=referral&utm_campaign=footer" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/process" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Blog",
    links: [
      ...[...blogs]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 3)
        .map((b) => ({ label: b.seoTitle ?? b.title, href: `/blog/${b.slug}` })),
      { label: "All articles", href: "/blog" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "LinkedIn", href: CONTACT.linkedin },
      { label: "X / Twitter", href: CONTACT.x },
    ],
  },
];

export default function Footer() {
  return (
    <footer data-cta-zone className="theme-dark satin-dark overflow-hidden border-t border-white/10">
      <div className="container-page pt-16 sm:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr_0.8fr]">
          <div>
            <Logo variant="light" height={30} />
            <p className="font-display mt-6 max-w-sm text-[26px] uppercase leading-[1.05]">
              {TAGLINE}
            </p>
            <ul className="mt-6 space-y-1.5">
              {EMAILS.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="link-draw inline-block break-all text-[15px] text-foreground">
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="label mb-5">{col.title}</h2>
              <ul className="space-y-3 text-[15px]">
                {col.links.map((l) => {
                  const cls = "link-draw text-muted-foreground transition-colors hover:text-foreground";
                  return (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className={cls}>
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {l.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t pt-6 text-[13px] text-subtle sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Aethyl Global. All rights reserved. ·{" "}
            <a href="/privacy" className="underline-offset-4 hover:text-foreground hover:underline">Privacy &amp; cookies</a>
          </p>
          <p>Remote team · {CONTACT.regions}</p>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <p
        aria-hidden="true"
        className="font-display pointer-events-none mt-6 select-none whitespace-nowrap text-center text-[19vw] uppercase leading-[0.78] text-foreground/[0.06]"
      >
        Aethyl
      </p>
    </footer>
  );
}
