import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import HeroLeadForm from "@/components/HeroLeadForm";
import ServiceVisual from "@/components/visuals/ServiceVisuals";
import Process from "@/components/Process";
import BlogTeaser from "@/components/BlogTeaser";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import { Badge, SectionHeading, buttonVariants } from "@/components/ui";
import { allServices, childrenOf, getServiceBySlug, pillars } from "@/data/services";
import ServiceIcon from "@/components/ServiceIcon";
import { marketsFor } from "@/data/markets";
import { getLocalTitle } from "@/data/local";
import { specialismsFor } from "@/data/specialisms";
import { AREA_SERVED, SITE_NAME, SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${service.metaTitle} | ${SITE_NAME}`,
      description: service.metaDescription,
    },
  };
}

const heroNeedByPillar: Record<string, string | undefined> = {
  software: "Website or app",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "UAE tax",
};
const formNeedByPillar: Record<string, string | undefined> = {
  software: "Website or web app",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "Tax (UAE)",
};

/** Pre-selects the matching option in the hero quote form. */
const heroNeed: Record<string, string> = {
  "custom-dashboards": "Dashboard / CRM",
  "crm-development": "Dashboard / CRM",
  "zoho-crm-development-integration": "Dashboard / CRM",
  "mobile-app-development": "Website or app",
  "business-automation": "Automation / AI",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "UAE tax",
};

/** Pre-selects the matching option in the contact form. */
const formNeed: Record<string, string> = {
  "custom-dashboards": "Custom dashboard",
  "crm-development": "CRM",
  "zoho-crm-development-integration": "CRM",
  "mobile-app-development": "Mobile app",
  "business-automation": "Automation / AI agents",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "Tax (UAE)",
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const url = `${SITE_URL}/services/${service.slug}`;
  const isPillarPage = service.slug === service.pillar;
  // Area pages list their own services; sub-pages list their siblings,
  // then the other areas, so related pages are always one click away.
  const children = isPillarPage ? childrenOf(service.slug) : [];
  const siblings = service.parent ? childrenOf(service.parent).filter((s) => s.slug !== service.slug) : [];
  const otherAreas = allServices.filter((s) => s.slug === s.pillar && s.pillar !== service.pillar);
  const others = [...siblings, ...otherAreas];
  const cities = marketsFor(service.slug);
  const specs = specialismsFor(service.slug);
  const pillar = pillars.find((p) => p.id === service.pillar)!;
  const isSoftware = service.pillar === "software";
  // A pillar's own page (e.g. /services/marketing) skips the pillar crumb.
  const crumbs = [
    { name: "Services", href: "/services" },
    ...(isPillarPage ? [] : [{ name: pillar.name, href: service.parent ? `/services/${service.parent}` : `/services#${pillar.id}` }]),
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    description: service.metaDescription,
    url,
    serviceType: service.name,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: AREA_SERVED,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: c.name,
        item: `${SITE_URL}${c.href}`,
      })),
      { "@type": "ListItem", position: crumbs.length + 2, name: service.name, item: url },
    ],
  };

  return (
    <>
      <PageHero
        crumbs={crumbs}
        current={service.name}
        eyebrow={isPillarPage ? `${pillar.name} at Aethyl Global` : `${pillar.name} · ${service.name}`}
        title={service.h1}
        intro={
          <>
            <p>{service.intro[0]}</p>
            {service.partnerNote && (
              <p className="mt-4 text-[15px] font-medium text-foreground">
                <span className="hl">{service.partnerNote}</span>
              </p>
            )}
          </>
        }
        actions={
          <>
            <Link href="#deliverables" className={buttonVariants({ variant: "outline", size: "lg" })}>
              {isSoftware ? "What we build" : "What you get"}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </>
        }
        visual={
          <HeroLeadForm
            title={service.slug === "zoho-crm-development-integration" ? "Discuss your Zoho CRM project" : isSoftware ? `Get a free ${service.name.toLowerCase()} quote` : `Talk to us about ${service.name.toLowerCase()}`}
            defaultNeed={heroNeed[service.slug] ?? heroNeedByPillar[service.pillar]}
            source={`service-hero:${service.slug}`}
          />
        }
      />

      {/* Area pages: every service in this area, one click away */}
      {children.length > 0 && (
        <section aria-labelledby="area-services" className="border-t py-14 sm:py-20">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="label">{pillar.name} services</p>
                <h2 id="area-services" className="font-display mt-3 text-[28px] leading-[1.12] sm:text-[40px]">
                  Explore our <em>{pillar.name.toLowerCase()} services</em>
                </h2>
              </div>
              <p className="max-w-md text-[15px] text-muted-foreground">{pillar.description}</p>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {children.map((c, i) => (
                <li key={c.slug} data-reveal data-reveal-delay={(i % 3) * 70}>
                  <Link
                    href={`/services/${c.slug}`}
                    className={
                      i === 0
                        ? "group flex h-full flex-col rounded-2xl bg-foreground p-6 text-background transition-transform duration-300 hover:-translate-y-1"
                        : "group flex h-full flex-col rounded-2xl border border-border bg-white p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-foreground"
                    }
                  >
                    <span className={i === 0 ? "flex size-10 items-center justify-center rounded-lg bg-lime text-ink" : "flex size-10 items-center justify-center rounded-lg bg-muted text-blue"}>
                      <ServiceIcon name={c.icon} className="size-5" />
                    </span>
                    <span className="mt-6 text-[19px] font-semibold leading-snug">{c.name}</span>
                    <span className={i === 0 ? "mt-2 text-[14px] leading-relaxed text-background/70" : "mt-2 text-[14px] leading-relaxed text-muted-foreground"}>{c.summary}</span>
                    <span className={i === 0 ? "mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-semibold text-lime" : "mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-semibold text-blue"}>
                      Explore
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Problem + good fit */}
      <section className="satin-light py-14 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-[28px] sm:text-[36px]">The <em>approach</em></h2>
            <div className="mt-6 space-y-4">
              {service.intro.slice(1).map((p) => (
                <p key={p} className="text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </div>
            <div data-reveal className="mt-8 max-w-xl">
            <div className="satin-light rounded-3xl p-4 sm:p-6">
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-50px_rgba(10,10,11,0.45)]">
                <div className="flex h-10 items-center gap-2 border-b px-4">
                  <span className="size-2.5 rounded-full bg-input" />
                  <span className="size-2.5 rounded-full bg-input" />
                  <span className="size-2.5 rounded-full bg-lime" />
                  <span className="ml-auto text-[12px] text-subtle">Illustrative</span>
                </div>
                <div className={service.icon === "mobile" ? "h-72 overflow-hidden p-6 pb-0" : "h-72 p-6"}>
                  <ServiceVisual name={service.icon} />
                </div>
              </div>
            </div>
            </div>
            {service.stack && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={service.stackLabel ?? "Typical technology"}>
                {service.stack.map((t) => (
                  <li key={t}><Badge>{t}</Badge></li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2 className="font-display text-[28px] sm:text-[36px]">A good fit <em>if…</em></h2>
            <ul className="mt-6 space-y-2">
              {service.goodFit.map((g) => (
                <li key={g} className="flex gap-4 rounded-lg bg-white px-5 py-4 text-[16px]">
                  <span className="mt-[0.45em] size-2 shrink-0 rounded-full bg-lime ring-2 ring-lime/30" aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="py-16 sm:py-32">
        <div className="container-page">
          <SectionHeading label="Deliverables" index="01" title={isSoftware ? <>What we <em>build</em></> : <>What you <em>get</em></>} description={service.summary} />
          <ul className="mt-14 grid gap-3 md:grid-cols-2">
            {service.deliverables.map((d, i) => (
              <li key={d.title} data-reveal className={i === 0 ? "rounded-xl bg-foreground p-8 text-background sm:p-10" : "rounded-xl border border-border bg-white p-8 sm:p-10"}>
                <span className={i === 0 ? "text-[13px] tabular-nums text-lime" : "text-[13px] tabular-nums text-subtle"}>0{i + 1}</span>
                <h3 className="mt-6 text-[20px] font-semibold leading-tight">{d.title}</h3>
                <p className={i === 0 ? "mt-2 text-[15px] leading-relaxed text-background/70" : "mt-2 text-[15px] leading-relaxed text-muted-foreground"}>{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process index="02" />

      <section className="border-t py-16 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading label="FAQ" index="03" title={<>{`${service.name},`} <em>answered</em></>} />
          <FAQList faqs={service.faqs} />
        </div>
      </section>

      <BlogTeaser title={<>Related <em>reading</em></>} slugs={service.relatedPosts} index="04" />

      {specs.length > 0 && (
        <section className="py-14 sm:py-20">
          <div className="container-page">
            <p className="label">Specialist services</p>
            <h2 className="font-display mt-3 max-w-3xl text-[26px] leading-[1.15] sm:text-[36px]">
              Focused <em>{service.name.toLowerCase()}</em> services
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {specs.map((s, i) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${service.slug}/${s.slug}`}
                    className={
                      i === 0
                        ? "group flex h-full flex-col justify-between gap-6 rounded-2xl bg-foreground p-6 text-background"
                        : "group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-white p-6 transition-colors hover:border-foreground"
                    }
                  >
                    <span>
                      <span className="block text-[17px] font-semibold leading-tight">{s.name}</span>
                      <span className={i === 0 ? "mt-2 block text-[14px] text-background/65" : "mt-2 block text-[14px] text-muted-foreground"}>{s.tagline}</span>
                    </span>
                    <ArrowUpRight className={i === 0 ? "size-4 text-lime" : "size-4 text-subtle group-hover:text-foreground"} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {cities.length > 0 && (
        <section className="theme-dark satin-dark py-14 sm:py-20">
          <div className="container-page">
            <p className="label">Where we work</p>
            <h2 className="font-display mt-3 max-w-3xl text-[26px] leading-[1.15] sm:text-[36px]">
              {service.name} <em>by market</em>
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] text-muted-foreground">
              A remote team working in your time zone, language and currency. Pick your city for local details.
            </p>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {cities.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/services/${service.slug}/${m.slug}`}
                    className="group flex h-full items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 transition-colors hover:border-lime"
                  >
                    <MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                    <span className="text-[14px] leading-tight sm:text-[15px]">
                      <span className="block font-semibold">{m.city}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{getLocalTitle(service.slug, m.slug)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="border-t py-16 sm:py-20">
        <div className="container-page">
          <h2 className="font-display mb-8 text-[26px] sm:text-[32px]">
            {siblings.length ? <>More <em>{pillar.name.toLowerCase()} services</em></> : <>Other <em>services</em></>}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between rounded-lg border border-border bg-white px-5 py-5 transition-colors hover:border-foreground"
                >
                  <span className="flex items-center gap-3">
                    <ServiceIcon name={s.icon} className="size-4 text-blue" />
                    <span className="text-[15.5px] font-semibold sm:text-[17px]">{s.slug === s.pillar ? `All ${s.name.toLowerCase()} services` : s.name}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-subtle group-hover:text-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactPanel
        heading={isSoftware ? `Let’s scope your ${service.name.toLowerCase()} project` : `Talk to us about ${service.name.toLowerCase()}`}
        defaultNeed={formNeed[service.slug] ?? formNeedByPillar[service.pillar]}
      />

      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd, faqJsonLd(service.faqs)]} />
    </>
  );
}
