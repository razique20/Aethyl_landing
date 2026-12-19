import type { Metadata } from "next";
import Link from "next/link";
import { recentServiceContactHref } from "@/components/RecentServiceChoices";
import { Activity, ArrowUpRight, Cable, Camera, KeyRound } from "lucide-react";
import PageHero from "@/components/PageHero";
import { BlogRow } from "@/components/BlogTeaser";
import { buttonVariants } from "@/components/ui";
import { CONTACT, SITE_NAME, SITE_URL } from "@/lib/site";
import { elvFiberBlogs, elvFiberImage } from "@/data/blogs-elv-fiber";

const path = "/elv-and-fiber-services";
const title = "UAE ELV & Fiber Services: CCTV, Access Control & OTDR";
const description = "Ask Aethyl for a trusted partner introduction for CCTV, physical access control, optical fiber splicing or OTDR testing in the UAE.";
const options = [
  { id: "cctv", icon: Camera, title: "CCTV", detail: "Discuss your site's recording needs, equipment, who may access footage, and what you need to verify during handover.", guide: "cctv-planning-checklist-uae-business" },
  { id: "access-control", icon: KeyRound, title: "Access control", detail: "Plan who may enter which parts of a building and when. Discuss doors, visitor access, credential management and responsibilities with a provider.", guide: "office-access-control-permissions-checklist" },
  { id: "fiber-splicing", icon: Cable, title: "Optical fiber splicing", detail: "Discuss joining or repairing optical fibers, including which links are in scope, how the work will be labeled and what records the partner will hand over.", guide: "optical-fiber-splicing-scope-checklist" },
  { id: "otdr-testing", icon: Activity, title: "OTDR testing", detail: "Set the fiber links, acceptance criteria and report requirements for optical time-domain reflectometer (OTDR) testing or fault investigation.", guide: "otdr-test-report-handover" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, siteName: SITE_NAME, url: `${SITE_URL}${path}`, images: [elvFiberImage] },
};

export default function ElvAndFiberServices() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        current="ELV & fiber services"
        eyebrow="Aethyl Global · Through trusted partners"
        title={<>ELV and fiber services, <em>through trusted partners.</em></>}
        intro={<p>Planning CCTV, physical access control or optical fiber work for a UAE site? Tell Aethyl what you need. We can discuss an introduction to a trusted partner for equipment, installation or testing.</p>}
        actions={<Link href="#elv-fiber-services" className={buttonVariants({ variant: "audit", size: "lg" })}>Explore the four services <ArrowUpRight aria-hidden="true" /></Link>}
        visual={null}
      />
      <section id="elv-fiber-services" className="satin-light scroll-mt-20 py-14 sm:py-24">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold sm:text-4xl">What partners can help with</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">From extra-low voltage (ELV) systems for a fit-out to fiber work on existing links, start by telling us what you want to install, change or verify.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {options.map(({ id, icon: Icon, title, detail, guide }) => (
              <article id={id} key={id} className="scroll-mt-24 rounded-xl border border-border bg-white p-6 sm:p-8">
                <Icon className="size-6 text-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[24px] font-semibold">{title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{detail}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                  <Link href={recentServiceContactHref(id, `uae-elv-${id}`)} className="inline-flex items-center gap-1.5 font-semibold text-foreground underline underline-offset-4 hover:text-blue">Enquire about {title} <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
                  <Link href={`/blog/${guide}`} className="text-foreground underline underline-offset-4 hover:text-blue">Read the {title} guide</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page py-14 sm:py-24" aria-labelledby="elv-partner-intro">
        <h2 id="elv-partner-intro" className="font-display text-2xl font-semibold sm:text-4xl">What to share in your first enquiry</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Tell us the emirate, site type, service and target date. The partner handles the site assessment, scope, quote and any required permissions or approvals with you. Aethyl coordinates the introduction. Confirm the provider&apos;s qualifications and requirements for your site before booking work.</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Please keep private floor plans, credentials, footage and access logs out of the first enquiry.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href="/contact?from=uae-elv-fiber-services" className={buttonVariants({ variant: "audit", size: "lg" })}>Discuss your project <ArrowUpRight aria-hidden="true" /></Link>
          <a href={`mailto:${CONTACT.email}`} className="text-foreground underline underline-offset-4 hover:text-blue">{CONTACT.email}</a>
        </div>
      </section>
      <section id="elv-fiber-guides" className="satin-light scroll-mt-20 py-14 sm:py-24" aria-labelledby="elv-guides-heading">
        <div className="container-page">
          <p className="label">Aethyl Journal</p>
          <h2 id="elv-guides-heading" className="mt-3 font-display text-2xl font-semibold sm:text-4xl">Five guides for planning and handover</h2>
          <ul className="mt-7 divide-y divide-border border-y border-border">
            {elvFiberBlogs.map((blog) => <li key={blog.slug}><BlogRow blog={blog} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
