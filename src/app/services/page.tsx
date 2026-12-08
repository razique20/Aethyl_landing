import type { Metadata } from "next";
import Pillars from "@/components/Pillars";
import ServicesBento from "@/components/ServicesBento";
import Process from "@/components/Process";
import AuditCTA from "@/components/AuditCTA";

export const metadata: Metadata = {
  title: "Software, Digital Marketing, Accounting & UAE Tax Services",
  description:
    "Business services for Dubai and UAE companies: software (dashboards, CRM, web and mobile app development, AI automation), digital marketing, accounting, bookkeeping, and UAE corporate tax and VAT support, with one point of contact. Book a free 30-minute call.",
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
      <Pillars headingAs="h1" />
      <ServicesBento index="02" />
      <Process index="03" />
      <AuditCTA />
    </>
  );
}
