import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import BlogTeaser from "@/components/BlogTeaser";
import { buttonVariants } from "@/components/ui";
import { CONTACT, SITE_NAME, SITE_URL } from "@/lib/site";

const path = "/expansion-partnerships";
const title = "Expansion partnerships at Aethyl Global";
const description = "Talk with Aethyl about the practical work of planning an office, building delivery capacity and growing the team at a global digital studio.";
const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Aethyl expansion partnership enquiry")}&body=${encodeURIComponent("Hello Aethyl,\r\n\r\nI'm interested in discussing your expansion plans.\r\nOrganisation and role: \r\nWhere we could help: \r\nBest way to reach me: \r\n")}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, siteName: SITE_NAME, url: `${SITE_URL}${path}` },
};

const guides = [
  "when-a-remote-studio-needs-an-office",
  "planning-first-hires-digital-studio",
  "strategic-partnership-questions",
  "how-to-run-partnership-pilot",
];

export default function ExpansionPartnershipsPage() {
  return (
    <>
      <PageHero
        crumbs={[]}
        current="Expansion partnerships"
        eyebrow="Aethyl Global · Expansion partnerships"
        title={<>Partner with Aethyl on <em>its next stage.</em></>}
        intro={<p>We are exploring how to establish an office and grow our delivery team. We are open to talking with organisations and operators who know how to turn those plans into a working business.</p>}
        actions={<a href={mail} className={buttonVariants({ variant: "audit", size: "lg" })}>Email us about a partnership <ArrowUpRight aria-hidden="true" /></a>}
        visual={null}
      />
      <section className="satin-light py-14 sm:py-24">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold sm:text-4xl">Where a partner could help</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-border bg-white p-6"><h3 className="text-lg font-semibold">Office planning</h3><p className="mt-2 text-muted-foreground">Work out what an office needs to accomplish, which setup paths fit the work and when a physical space would make sense.</p></article>
            <article className="rounded-xl border border-border bg-white p-6"><h3 className="text-lg font-semibold">Hiring and training</h3><p className="mt-2 text-muted-foreground">Plan the first roles, how new colleagues are onboarded and who will own client delivery as the team grows.</p></article>
            <article className="rounded-xl border border-border bg-white p-6"><h3 className="text-lg font-semibold">Delivery operations</h3><p className="mt-2 text-muted-foreground">Bring experience in running a services team, setting up client handovers or testing a small operating partnership.</p></article>
          </div>
        </div>
      </section>
      <section className="container-page py-14 sm:py-24">
        <h2 className="font-display text-2xl font-semibold sm:text-4xl">Start with an introduction</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Tell us what you do and which part of the expansion you could help with. A short introduction is enough. Please do not email identity documents, bank details or confidential financial information.</p>
        <a href={mail} className={buttonVariants({ variant: "audit", className: "mt-6" })}>{CONTACT.email} <ArrowUpRight aria-hidden="true" /></a>
        <p className="mt-5 max-w-2xl text-sm text-muted-foreground">This page is for introductions only. No funds or commitments are requested. Any formal arrangement would be subject to applicable approvals and a separate written agreement.</p>
        <p className="mt-4 text-sm text-muted-foreground">New to Aethyl? <Link href="/about" className="link-draw text-foreground">Learn what we do</Link>. We work across software, marketing, accounting and tax, with accounting and tax delivered through partners.</p>
      </section>
      <BlogTeaser title="Field notes on growing a delivery team" slugs={guides} />
    </>
  );
}
