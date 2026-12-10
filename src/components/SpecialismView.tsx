import Link from "next/link";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import HeroLeadForm from "@/components/HeroLeadForm";
import Process from "@/components/Process";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import ContactPanel from "@/components/ContactPanel";
import JsonLd from "@/components/JsonLd";
import ServiceIcon from "@/components/ServiceIcon";
import { getServiceBySlug, pillars } from "@/data/services";
import { marketsFor } from "@/data/markets";
import { specialismsFor, type Specialism } from "@/data/specialisms";
import { SITE_URL } from "@/lib/site";

const heroNeed: Record<string, string> = {
  software: "Website or app",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "UAE tax",
};
const formNeed: Record<string, string> = {
  software: "Website or web app",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "Tax (UAE)",
};

/** Lower-case a name for mid-sentence use without breaking brands and acronyms. */
const keepCase = /^(Power|WhatsApp|TikTok|LinkedIn|Instagram|Google|Meta|Shopify|React|Arabic|SEO|CRM|AI|VAT|WPS|B2B|MVP)\b/;
function inSentence(name: string) {
  return keepCase.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1);
}

/** Page for a specialist service, e.g. /services/custom-dashboards/power-bi-development. */
export default function SpecialismView({ spec }: { spec: Specialism }) {
  const service = getServiceBySlug(spec.parent)!;
  const pillar = pillars.find((p) => p.id === service.pillar)!;
  const siblings = specialismsFor(spec.parent).filter((s) => s.slug !== spec.slug);
  const cities = marketsFor(spec.parent);
  const url = `${SITE_URL}/services/${spec.parent}/${spec.slug}`;

  const crumbs = [
    { name: "Services", href: "/services" },
    { name: pillar.name, href: `/services/${service.pillar}` },
    { name: service.name, href: `/services/${service.slug}` },
  ];
  const faqs = [...spec.faqs, ...service.faqs.slice(0, 2)];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: spec.name,
    description: spec.metaDescription,
    url,
    serviceType: spec.name,
    category: service.name,
    provider: { "@id": `${SITE_URL}/#organization` },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 2, name: c.name, item: `${SITE_URL}${c.href}` })),
      { "@type": "ListItem", position: crumbs.length + 2, name: spec.name, item: url },
    ],
  };

  return (
    <>
      <PageHero
        crumbs={crumbs}
        current={spec.name}
        eyebrow={`${service.name} · ${spec.name}`}
        title={spec.h1}
        intro={
          <>
            <p>{spec.intro}</p>
            {service.partnerNote && (
              <p className="mt-4 text-[15px] font-medium text-foreground">
                <span className="hl">{service.partnerNote}</span>
              </p>
            )}
          </>
        }
        actions={
          <Link href="#features" className="inline-flex h-12 items-center gap-2.5 rounded-sm border border-foreground/30 px-5 text-[14px] font-medium hover:border-foreground">
            What&rsquo;s included
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        }
        visual={<HeroLeadForm title={`Get a quote for ${inSentence(spec.name)}`} defaultNeed={heroNeed[service.pillar]} source={`specialism:${spec.parent}:${spec.slug}`} />}
      />

      {/* Features */}
      <section id="features" className="theme-dark satin-dark scroll-mt-20 py-14 sm:py-24">
        <div className="container-page">
          <p className="label">What&rsquo;s included</p>
          <h2 className="font-display mt-3 max-w-3xl text-[28px] leading-[1.12] sm:text-[40px]">
            {spec.name}, <em>end to end</em>
          </h2>
          <ul className={spec.features.length === 4 ? "mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" : "mt-10 grid gap-3 md:grid-cols-3"}>
            {spec.features.map(([title, text], i) => (
              <li
                key={title}
                data-reveal
                className={i === 0 ? "rounded-2xl bg-lime p-7 text-ink" : "rounded-2xl border border-white/10 bg-white/[0.04] p-7"}
              >
                <Check className={i === 0 ? "size-5" : "size-5 text-lime"} aria-hidden="true" />
                <h3 className="mt-6 text-[19px] font-semibold leading-tight">{title}</h3>
                <p className={i === 0 ? "mt-2 text-[15px] leading-relaxed text-ink/75" : "mt-2 text-[15px] leading-relaxed text-muted-foreground"}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Part of the wider service */}
      <section className="py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="label">Part of {service.name.toLowerCase()}</p>
            <h2 className="font-display mt-3 text-[26px] leading-[1.15] sm:text-[34px]">
              Every project <em>also includes</em>
            </h2>
            <Link href={`/services/${service.slug}`} className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-blue hover:underline">
              {service.name} overview <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {service.deliverables.slice(0, 4).map((d) => (
              <li key={d.title} className="rounded-xl border bg-white p-5">
                <p className="text-[16px] font-semibold">{d.title}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process index="02" />

      <section className="border-t py-14 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <p className="label">FAQ</p>
            <h2 className="font-display mt-3 text-[28px] leading-[1.12] sm:text-[40px]">
              {spec.name}, <em>answered</em>
            </h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      {/* Related specialisms */}
      {siblings.length > 0 && (
        <section className="satin-light py-14 sm:py-20">
          <div className="container-page">
            <h2 className="font-display mb-8 text-[24px] sm:text-[30px]">
              More {service.name.toLowerCase()} <em>services</em>
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.parent}/${s.slug}`}
                    className="group flex h-full items-start justify-between gap-3 rounded-xl border border-border bg-white px-5 py-5 transition-colors hover:border-foreground"
                  >
                    <span className="flex gap-3">
                      <ServiceIcon name={service.icon} className="mt-0.5 size-4 shrink-0 text-blue" />
                      <span>
                        <span className="block text-[16px] font-semibold">{s.name}</span>
                        <span className="mt-1 block text-[13.5px] text-muted-foreground">{s.tagline}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-subtle group-hover:text-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            {cities.length > 0 && (
              <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-muted-foreground">
                <span className="font-medium text-foreground">Markets we serve:</span>
                {cities.map((m) => (
                  <Link key={m.slug} href={`/services/${spec.parent}/${m.slug}`} className="inline-flex items-center gap-1 hover:text-blue">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {m.city}
                  </Link>
                ))}
              </p>
            )}
          </div>
        </section>
      )}

      <ContactPanel heading={`Talk to us about ${inSentence(spec.name)}`} defaultNeed={formNeed[service.pillar]} />

      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd, faqJsonLd(faqs)]} />
    </>
  );
}
