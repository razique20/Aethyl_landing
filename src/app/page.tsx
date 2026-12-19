import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import ServiceLoop from "@/components/home/ServiceLoop";
import StarterOffers from "@/components/home/StarterOffers";
import Audience from "@/components/home/Audience";
import OnePartner from "@/components/home/OnePartner";
import Process from "@/components/Process";
import Marquee from "@/components/home/Marquee";
import BlogTeaser from "@/components/BlogTeaser";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import AuditCTA from "@/components/AuditCTA";
import EnquiryForm from "@/components/home/EnquiryForm";
import BrandFilm from "@/components/home/BrandFilm";
import { SectionHeading, buttonVariants } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { pillars, services } from "@/data/services";
import { AREA_SERVED, CONTACT, SAME_AS, SITE_NAME, SITE_URL, mailtoTeam } from "@/lib/site";

const TITLE = "Global Digital Studio: Web, App & Software Development, Design and Marketing | Aethyl Global";
const DESCRIPTION =
  "Every service a growing business needs. One partner. Aethyl Global is a global digital studio: web and app development, custom software, design, branding and digital marketing, plus accounting and tax with trusted partners, for businesses across the Middle East, India, Europe and the Americas.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: TITLE,
    description:
      "Software, marketing, accounting and tax for growing businesses, with one point of contact. Book a free 30-minute call.",
  },
};

const faqs = [
  {
    q: "What does Aethyl Global do?",
    a: "Aethyl Global is a business services company. We help growing businesses with software, marketing, accounting and tax, so they can work with one partner instead of several.",
  },
  {
    q: "Do you do the accounting and tax work yourselves?",
    a: "Accounting and tax services are delivered with trusted accounting and tax partners. We coordinate the work and stay your point of contact throughout.",
  },
  {
    q: "Which tax services do you cover?",
    a: "UAE corporate tax and VAT: registration, filing and compliance support, delivered with our trusted tax partners.",
  },
  {
    q: "What happens in the free 30-minute call?",
    a: "We talk through how your business runs today and where you need help, then recommend what to tackle first, with a rough scope and budget range. There is no cost and no obligation.",
  },
  {
    q: "Where are your clients, and where is your team?",
    a: "We work with clients across the Middle East, India, Europe and the Americas. Our team works remotely, over video calls and shared tools, in your time zone where it matters.",
  },
];

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  email: CONTACT.email,
  areaServed: AREA_SERVED,
  sameAs: SAME_AS,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Business services",
    itemListElement: pillars.map((p) => ({
      "@type": "OfferCatalog",
      name: p.name,
      description: p.description,
      itemListElement:
        p.id === "software"
          ? services.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.h1,
                description: s.metaDescription,
                url: `${SITE_URL}/services/${s.slug}`,
              },
            }))
          : p.items.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item.label,
                ...(p.href ? { url: `${SITE_URL}${p.href}` } : {}),
              },
            })),
    })),
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <BrandFilm />
      <ServiceLoop />
      <StarterOffers />
      <OnePartner />
      <Audience />
      <section aria-labelledby="expansion-partnerships" className="border-y border-border py-12 sm:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="label">Expansion partnerships</p>
            <h2 id="expansion-partnerships" className="mt-3 font-display text-[26px] font-semibold sm:text-4xl">Partner with Aethyl on its next stage.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">We are open to conversations about office planning, hiring and building a stronger delivery team.</p>
          </div>
          <Link href="/expansion-partnerships" className={buttonVariants({ variant: "outline", size: "lg", className: "shrink-0" })}>Explore expansion partnerships <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
      <Process />
      <section id="faq" className="py-16 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              label="FAQ"
              index="05"
              title={
                <>
                  Questions, <em>answered.</em>
                </>
              }
              description={
                <>
                  Something else on your mind?{" "}
                  <a href={mailtoTeam("Question from aethyl.com")} className="link-draw text-foreground">
                    Email us
                  </a>
                  .
                </>
              }
            />
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>
      <BlogTeaser index="06" />
      <EnquiryForm />
      <AuditCTA />
      <JsonLd data={[businessJsonLd, faqJsonLd(faqs)]} />
    </>
  );
}
