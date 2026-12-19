import type { Metadata } from "next";
import Link from "next/link";
import { recentServiceContactHref } from "@/components/RecentServiceChoices";
import { ArrowUpRight, Building2, ClipboardCheck, IdCard, Scale } from "lucide-react";
import PageHero from "@/components/PageHero";
import BlogTeaser from "@/components/BlogTeaser";
import { buttonVariants } from "@/components/ui";
import { CONTACT, SITE_NAME, SITE_URL } from "@/lib/site";
import { uaeBusinessBlogs } from "@/data/blogs-uae-business";

const path = "/uae-business-services";
const title = "UAE Business Setup, Workspace & Golden Visa Support";
const description = "Speak with Aethyl about UAE business space, company setup, Golden Visa support and investment-plan referrals through trusted partners.";
const options = [
  { id: "business-space", icon: Building2, title: "Business space", detail: "Share your team size, location and how you will use the space. A trusted partner can help you compare workspace options and check what to confirm with the licensing authority before signing.", guide: "uae-business-space-lease-checklist", action: "Ask about workspace" },
  { id: "business-setup", icon: ClipboardCheck, title: "Business setup", detail: "Tell us what your company will do and where it plans to operate. We can introduce you to a trusted setup partner to discuss mainland or free-zone routes, licensing steps and documentation.", guide: "uae-business-setup-mainland-vs-free-zone", action: "Ask about business setup" },
  { id: "golden-visa", icon: IdCard, title: "Golden Visa", detail: "Ask for a partner introduction to discuss the relevant UAE Golden Residency category, evidence and application route. The responsible government authority decides eligibility and approval.", guide: "uae-golden-visa-preparation-checklist", action: "Ask about Golden Visa support" },
  { id: "investment-plans", icon: Scale, title: "Investment plans", detail: "If you are weighing an investment decision, we can discuss an introduction to a suitable provider. Aethyl does not recommend products, give investment advice, arrange transactions or accept funds. Verify a provider’s permissions independently before proceeding.", guide: "uae-investment-adviser-questions", action: "Request a provider introduction" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, siteName: SITE_NAME, url: `${SITE_URL}${path}`, images: ["/blog/aethyl-uae-business-guides.svg"] },
};

export default function UaeBusinessServices() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        current="UAE business services"
        eyebrow="Aethyl Global · Through trusted partners"
        title={<>UAE business services, <em>through trusted partners.</em></>}
        intro={<p>Looking for business space, setting up a company or preparing for a residency or investment conversation? Tell us what you need. Aethyl helps you connect with a relevant trusted partner, who explains their scope, fees and next steps directly.</p>}
        actions={<Link href="#partner-services" className={buttonVariants({ variant: "audit", size: "lg" })}>Explore the services <ArrowUpRight aria-hidden="true" /></Link>}
        visual={null}
      />
      <section id="partner-services" className="satin-light scroll-mt-20 py-14 sm:py-24">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold sm:text-4xl">What partners can help with</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {options.map(({ id, icon: Icon, title, detail, guide, action }) => (
              <article id={id} key={id} className="scroll-mt-24 rounded-xl border border-border bg-white p-6 sm:p-8">
                <Icon className="size-6 text-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[24px] font-semibold">{title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{detail}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                  <Link href={recentServiceContactHref(id, `uae-partner-${id}`)} className="inline-flex items-center gap-1.5 font-semibold text-foreground underline underline-offset-4 hover:text-blue">{action} <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
                  <Link href={`/blog/${guide}`} className="text-foreground underline underline-offset-4 hover:text-blue">Read the guide</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page py-14 sm:py-24" aria-labelledby="uae-partner-intro">
        <h2 id="uae-partner-intro" className="font-display text-2xl font-semibold sm:text-4xl">What happens after you enquire</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Start with the service you need and your preferred emirate. If a partner is a fit, we explain the proposed introduction. You then confirm the provider, scope, written fees and any required approvals before deciding whether to proceed.</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Please do not send passport copies, Emirates ID, bank details or financial statements with your first enquiry. Availability, licensing and residency decisions depend on the relevant authorities. An introduction is not an approval or a promise of returns.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href="/contact?from=uae-partner-services" className={buttonVariants({ variant: "audit", size: "lg" })}>Make an enquiry <ArrowUpRight aria-hidden="true" /></Link>
          <a href={`mailto:${CONTACT.email}`} className="text-foreground underline underline-offset-4 hover:text-blue">{CONTACT.email}</a>
        </div>
      </section>
      <BlogTeaser title="Guides for your next UAE business decision" slugs={uaeBusinessBlogs.map(({ slug }) => slug)} />
    </>
  );
}
