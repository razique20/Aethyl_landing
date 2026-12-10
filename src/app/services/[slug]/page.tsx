import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import HeroLeadForm from "@/components/HeroLeadForm";
import ServiceVisual from "@/components/visuals/ServiceVisuals";
import Process from "@/components/Process";
import BlogTeaser from "@/components/BlogTeaser";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import { Badge, SectionHeading, buttonVariants } from "@/components/ui";
import { allServices, getServiceBySlug, pillars } from "@/data/services";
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

/** Pre-selects the matching option in the hero quote form. */
const heroNeed: Record<string, string> = {
  "custom-dashboards": "Dashboard / CRM",
  "crm-development": "Dashboard / CRM",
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
  const others = allServices.filter((s) => s.slug !== service.slug);
  const pillar = pillars.find((p) => p.id === service.pillar)!;
  const isSoftware = service.pillar === "software";
  // A pillar's own page (e.g. /services/marketing) skips the pillar crumb.
  const isPillarPage = service.slug === service.pillar;
  const crumbs = [
    { name: "Services", href: "/services" },
    ...(isPillarPage ? [] : [{ name: pillar.name, href: `/services#${pillar.id}` }]),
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
            title={isSoftware ? `Get a free ${service.name.toLowerCase()} quote` : `Talk to us about ${service.name.toLowerCase()}`}
            defaultNeed={heroNeed[service.slug]}
            source={`service-hero:${service.slug}`}
          />
        }
      />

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

      {/* Other services */}
      <section className="border-t py-16 sm:py-20">
        <div className="container-page">
          <h2 className="font-display mb-8 text-[26px] sm:text-[32px]">Other <em>services</em></h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between rounded-lg border border-border bg-white px-5 py-5 transition-colors hover:border-foreground"
                >
                  <span className="text-[15.5px] sm:text-[17px] font-semibold">{s.name}</span>
                  <ArrowUpRight className="size-4 text-subtle group-hover:text-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactPanel
        heading={isSoftware ? `Let’s scope your ${service.name.toLowerCase()} project` : `Talk to us about ${service.name.toLowerCase()}`}
        defaultNeed={formNeed[service.slug]}
      />

      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd, faqJsonLd(service.faqs)]} />
    </>
  );
}
