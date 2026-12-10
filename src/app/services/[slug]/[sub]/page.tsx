import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock, Languages, Wallet } from "lucide-react";
import PageHero from "@/components/PageHero";
import HeroLeadForm from "@/components/HeroLeadForm";
import Process from "@/components/Process";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import ServiceIcon from "@/components/ServiceIcon";
import { getServiceBySlug, pillars } from "@/data/services";
import { getMarket, localKeyword, marketsFor, serviceMarkets } from "@/data/markets";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getLocalCopy, getLocalTitle } from "@/data/local";
import { getSpecialism, specialisms } from "@/data/specialisms";
import SpecialismView from "@/components/SpecialismView";

interface Props {
  params: Promise<{ slug: string; sub: string }>;
}

export const dynamicParams = false;

/**
 * Two kinds of page share this segment: specialist services
 * (/services/custom-dashboards/power-bi-development) and markets
 * (/services/custom-dashboards/dubai). Slugs never overlap.
 */
export async function generateStaticParams() {
  return [
    ...specialisms.map((s) => ({ slug: s.parent, sub: s.slug })),
    ...Object.entries(serviceMarkets).flatMap(([slug, cities]) => cities.map((sub) => ({ slug, sub }))),
  ];
}

const heroNeed: Record<string, string> = {
  software: "Website or app",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "UAE tax",
};

const formNeedByPillar: Record<string, string> = {
  software: "Website or web app",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "Tax (UAE)",
};

function load(slug: string, city: string) {
  const service = getServiceBySlug(slug);
  const market = getMarket(city);
  const copy = getLocalCopy(slug, city);
  if (!service || !market || !copy || !(serviceMarkets[slug] ?? []).includes(city)) return null;
  const keyword = localKeyword[slug] ?? service.name;
  const headline = getLocalTitle(slug, city) ?? `${keyword} in ${market.city}`;
  return { service, market, keyword, copy, headline };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub: city } = await params;
  const spec = getSpecialism(slug, city);
  if (spec) {
    const path = `/services/${slug}/${city}`;
    return {
      title: spec.metaTitle,
      description: spec.metaDescription,
      alternates: { canonical: path },
      openGraph: { url: path, title: `${spec.metaTitle} | ${SITE_NAME}`, description: spec.metaDescription },
    };
  }
  const d = load(slug, city);
  if (!d) return {};
  const { market, keyword } = d;
  const path = `/services/${slug}/${city}`;
  const title = d.headline;
  const first = d.copy.intro.split(". ")[0].replace(/\.$/, "");
  const description = `${first}. ${keyword} in ${market.city}, free 30-minute call.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${title} | ${SITE_NAME}`, description },
  };
}

export default async function SubServicePage({ params }: Props) {
  const { slug, sub: city } = await params;
  const spec = getSpecialism(slug, city);
  if (spec) return <SpecialismView spec={spec} />;
  const d = load(slug, city);
  if (!d) notFound();
  const { service, market, keyword, copy, headline } = d;
  const [before, after] = headline.includes(market.city) ? headline.split(market.city) : [headline + " ", ""];
  const pillar = pillars.find((p) => p.id === service.pillar)!;
  const url = `${SITE_URL}/services/${slug}/${city}`;
  const otherCities = marketsFor(slug).filter((m) => m.slug !== city);

  const crumbs = [
    { name: "Services", href: "/services" },
    { name: pillar.name, href: `/services/${service.pillar}` },
    { name: service.name, href: `/services/${service.slug}` },
  ];

  const localFaqs = [
    copy.faq,
    {
      q: `Do you work with businesses in ${market.city}?`,
      a: `Yes. We work with clients in ${market.city} and across ${market.region} remotely. Calls, workshops and reviews happen over video in ${market.timezone}, and you have one point of contact throughout.`,
    },
    {
      q: `How do you price ${service.name.toLowerCase()} in ${market.city}?`,
      a: `After a free 30-minute call we send a written scope with a fixed quote. We can quote in ${market.currency} where that's easier for you.`,
    },
    ...service.faqs.slice(0, 2),
  ];

  const facts = [
    { icon: Clock, title: "Your time zone", text: `Calls and reviews scheduled in ${market.timezone}.` },
    { icon: Languages, title: "Your language", text: `We work in ${market.languages}${market.languages.includes("Arabic") ? ", with Arabic content where it helps" : ""}.` },
    { icon: Wallet, title: "Your currency", text: `Quotes in ${market.currency}${service.pillar === "software" ? `, and stores that accept ${market.payments}` : ""}.` },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: headline,
    description: service.metaDescription,
    url,
    serviceType: service.name,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: market.city, containedInPlace: { "@type": "Country", name: market.country } },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 2, name: c.name, item: `${SITE_URL}${c.href}` })),
      { "@type": "ListItem", position: crumbs.length + 2, name: market.city, item: url },
    ],
  };

  return (
    <>
      <PageHero
        crumbs={crumbs}
        current={market.city}
        eyebrow={`${keyword} · ${market.city}, ${market.country}`}
        title={
          <>
            {before}
            <em>{market.city}</em>
            {after}
          </>
        }
        intro={
          <>
            <p>{copy.intro}</p>
            {service.partnerNote && (
              <p className="mt-4 text-[15px] font-medium text-foreground">
                <span className="hl">{service.partnerNote}</span>
              </p>
            )}
          </>
        }
        actions={
          <Link href="#deliverables" className="inline-flex h-12 items-center gap-2.5 rounded-sm border border-foreground/30 px-5 text-[14px] font-medium hover:border-foreground">
            What you get
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        }
        visual={
          <HeroLeadForm
            title={`Get a free quote in ${market.city}`}
            defaultNeed={heroNeed[service.pillar]}
            source={`local:${slug}:${city}`}
          />
        }
      />

      {/* Local facts */}
      <section className="theme-dark satin-dark py-12 sm:py-16">
        <div className="container-page grid gap-3 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <f.icon className="size-5 text-lime" aria-hidden="true" />
              <p className="mt-4 text-[17px] font-semibold">{f.title}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What is different locally */}
      <section className="py-14 sm:py-24">
        <div className="container-page">
          <p className="label">Local focus</p>
          <h2 className="font-display mt-3 max-w-3xl text-[28px] leading-[1.12] sm:text-[40px]">
            What matters for {service.name.toLowerCase()} <em>in {market.city}</em>
          </h2>
          <ol className="mt-10 grid gap-3 md:grid-cols-3">
            {copy.points.map(([title, text], i) => (
              <li
                key={title}
                data-reveal
                className={i === 1 ? "rounded-2xl bg-lime p-7 text-ink sm:p-8" : "rounded-2xl border border-border bg-white p-7 sm:p-8"}
              >
                <span className={i === 1 ? "text-[13px] font-semibold tabular-nums" : "text-[13px] font-semibold tabular-nums text-blue"}>0{i + 1}</span>
                <h3 className="mt-6 text-[20px] font-semibold leading-tight">{title}</h3>
                <p className={i === 1 ? "mt-2 text-[15px] leading-relaxed text-ink/75" : "mt-2 text-[15px] leading-relaxed text-muted-foreground"}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="satin-light scroll-mt-20 py-14 sm:py-24">
        <div className="container-page">
          <p className="label">What you get</p>
          <h2 className="font-display mt-3 max-w-3xl text-[28px] leading-[1.12] sm:text-[40px]">
            Included in every <em>{service.name.toLowerCase()}</em> project
          </h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {service.deliverables.map((x, i) => (
              <li
                key={x.title}
                data-reveal
                className={i === 0 ? "rounded-xl bg-foreground p-7 text-background sm:p-9" : "rounded-xl border border-border bg-white p-7 sm:p-9"}
              >
                <span className={i === 0 ? "text-[13px] tabular-nums text-lime" : "text-[13px] tabular-nums text-subtle"}>0{i + 1}</span>
                <h3 className="mt-5 text-[19px] font-semibold leading-tight">{x.title}</h3>
                <p className={i === 0 ? "mt-2 text-[15px] leading-relaxed text-background/70" : "mt-2 text-[15px] leading-relaxed text-muted-foreground"}>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries + good fit */}
      <section className="py-14 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-[26px] sm:text-[34px]">
              Industries we support in <em>{market.city}</em>
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {market.industries.map((ind) => (
                <li key={ind} className="rounded-sm border bg-white px-3 py-2 text-[14px] font-medium">
                  {ind}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-[26px] sm:text-[34px]">
              A good fit <em>if…</em>
            </h2>
            <ul className="mt-6 space-y-2">
              {service.goodFit.map((g) => (
                <li key={g} className="flex gap-3 rounded-lg border bg-white px-5 py-4 text-[15px]">
                  <Check className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Process index="02" />

      <section className="border-t py-14 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <p className="label">FAQ</p>
            <h2 className="font-display mt-3 text-[28px] leading-[1.12] sm:text-[40px]">
              {`${service.name} in ${market.city},`} <em>answered</em>
            </h2>
          </div>
          <FAQList faqs={localFaqs} />
        </div>
      </section>

      {/* Internal links: same service elsewhere, and the main service page */}
      <section className="border-t py-14 sm:py-20">
        <div className="container-page">
          <h2 className="font-display mb-8 text-[24px] sm:text-[30px]">
            {service.name} in <em>other cities</em>
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full items-center justify-between rounded-lg bg-foreground px-5 py-4 text-background"
              >
                <span className="flex items-center gap-3">
                  <ServiceIcon name={service.icon} className="size-4 text-lime" />
                  <span className="text-[15px] font-semibold">{service.name} overview</span>
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
            {otherCities.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/services/${service.slug}/${m.slug}`}
                  className="group flex h-full items-center justify-between rounded-lg border border-border bg-white px-5 py-4 transition-colors hover:border-foreground"
                >
                  <span>
                    <span className="block text-[15px] font-semibold">
                      {m.city} <span className="font-normal text-subtle">· {m.country}</span>
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{getLocalTitle(service.slug, m.slug)}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-subtle group-hover:text-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactPanel heading={`Talk to us about ${service.name.toLowerCase()} in ${market.city}`} defaultNeed={formNeedByPillar[service.pillar]} />

      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd, faqJsonLd(localFaqs)]} />
    </>
  );
}
