import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Pillars from "@/components/Pillars";
import { buttonVariants } from "@/components/ui";
import { AUDIT_CTA } from "@/lib/site";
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
            <Link href={`${AUDIT_CTA.href}?from=services-hero`} className={buttonVariants({ variant: "audit", size: "lg" })}>
              {AUDIT_CTA.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="#software" className={buttonVariants({ variant: "outline", size: "lg" })}>
              See what we do
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </>
        }
      />
      <Pillars />
      <ServicesBento index="02" />
      <Process index="03" />
      <AuditCTA />
    </>
  );
}
