import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import HeroLeadForm from "@/components/HeroLeadForm";
import Pillars from "@/components/Pillars";
import { buttonVariants } from "@/components/ui";
import ServicesBento from "@/components/ServicesBento";
import Process from "@/components/Process";
import AuditCTA from "@/components/AuditCTA";

export const metadata: Metadata = {
  title: "Global Digital Studio: Web, App, Software, Design & Marketing Services",
  description:
    "A global digital studio for growing businesses: web design and development, mobile apps, custom software (dashboards, CRM, AI automation), branding, digital marketing, accounting and UAE tax support, with one point of contact. Book a free 30-minute call.",
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: "Services — Software, Marketing, Accounting & Tax | Aethyl Global",
    description:
      "Every service a growing business needs. One partner. Software, marketing, accounting and tax.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={<>Four services. <em>One partner.</em></>}
        intro="Work with one team on the things a growing business needs, instead of managing a developer, an agency and an accountant separately."
        actions={
          <>
            <Link href="#software" className={buttonVariants({ variant: "outline", size: "lg" })}>
              See what we do
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </>
        }
        visual={<HeroLeadForm title="Get a free quote" source="services-hero" />}
      />
      <Pillars />
      <ServicesBento index="02" />
      <section id="uae-partner-services" className="satin-light scroll-mt-24 py-12 sm:py-16" aria-labelledby="partner-services-heading">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label">Through trusted partners</p>
            <h2 id="partner-services-heading" className="mt-3 font-display text-2xl font-semibold sm:text-4xl">UAE business services</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Explore business space, company setup, Golden Visa support and investment-plan referrals through trusted partners.</p>
          </div>
          <Link href="/uae-business-services" className={buttonVariants({ variant: "outline", size: "lg", className: "self-start md:self-end" })}>Explore UAE business services <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="border-t border-border py-12 sm:py-16" aria-labelledby="elv-services-heading">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label">Through trusted partners</p>
            <h2 id="elv-services-heading" className="mt-3 font-display text-2xl font-semibold sm:text-4xl">ELV &amp; fiber services</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Ask about CCTV, physical access control, optical fiber splicing and OTDR testing for UAE sites.</p>
          </div>
          <Link href="/elv-and-fiber-services" className={buttonVariants({ variant: "outline", size: "lg", className: "self-start md:self-end" })}>Explore ELV &amp; fiber services <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
      <Process index="03" />
      <AuditCTA />
    </>
  );
}
