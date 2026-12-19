import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { buttonVariants } from "@/components/ui";
import { CONTACT, SITE_NAME, SITE_URL } from "@/lib/site";

const path = "/christmas";
const title = "Christmas offers for small businesses in the UAE";
const description = "Explore Christmas website design, mobile app, SEO, digital marketing, reporting dashboard and workflow automation offers for UAE small businesses.";
const image = "/aethyl-christmas-2026.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: SITE_NAME, images: [{ url: `${SITE_URL}${image}`, alt: "Christmas tree branches with warm lights and ornaments" }] },
};

const checklist = [
  { title: "Make holiday information easy to find", text: "Open your homepage and contact page on your phone. Check that any holiday hours and expected reply times agree. Put the most important update beside the contact button, not only in a social media post." },
  { title: "Follow one enquiry from click to reply", text: "Send a clearly labelled test from the route a customer actually uses. Check where it arrives, who is covering that inbox and when they will respond. Remove the test from your sales pipeline when you finish." },
  { title: "Write one short brief for January", text: "Name the customer, the task they need to complete, and what a successful result looks like. For example: a new customer can ask for a quote on a phone and your team knows who should reply next." },
];

const offers = [
  { slug: "starter-website", title: "Starter website for a small business", price: "AED 950", cadence: "one-time", scope: "A responsive starter website for a business that has its copy and images ready.", outside: "Domain, hosting and content production are separate.", ask: "What does your business do, what pages do you need, and do you have your content ready?" },
  { slug: "enhanced-website", title: "Custom website with an editable CMS", price: "AED 3,800", cadence: "one-time", scope: "Custom website design for up to 10 pages, an editable CMS and on-page SEO setup.", outside: "Domain, hosting and ongoing SEO are separate.", ask: "What is your current website, what pages do you need, and what should a visitor be able to do?" },
  { slug: "mobile-app", title: "Starter mobile app development", price: "AED 2,500", cadence: "one-time", scope: "A basic starter app for one platform. Confirm the screens and features included in your written quote.", outside: "App-store or developer account fees are separate. A second platform, login and payments are outside this scope.", ask: "Which platform and what is the one thing the user should be able to do?" },
  { slug: "seo-setup", title: "One-time SEO setup for a small website", price: "AED 1,200", cadence: "one-time", scope: "An initial SEO review, basic keyword research, page titles and descriptions, and a sitemap and Google Search Console setup check.", outside: "Ongoing SEO and ranking guarantees are not included.", ask: "What is your website URL, and which services and locations matter most to the business?" },
  { slug: "monthly-marketing", title: "Monthly digital marketing for local visibility", price: "AED 1,450", cadence: "per month", scope: "An entry package for local visibility and social content, with monthly reporting. Confirm the channels and posting schedule in writing before starting.", outside: "Paid ads and ad spend are not included.", ask: "Which channels do you already use, and what should a qualified enquiry look like?" },
  { slug: "reporting-dashboard", title: "KPI reporting dashboard", price: "AED 1,050", cadence: "one-time", scope: "A reporting dashboard for one existing spreadsheet source, to make your core business metrics easier to read.", outside: "This is a report, not an admin app. Data cleanup, live integrations and software licences are separate.", ask: "What spreadsheet tool do you use, and which metrics do you need to see together? Please don't send access credentials." },
  { slug: "workflow-automation", title: "Business workflow automation", price: "AED 1,750", cadence: "one-time", scope: "One starter workflow connecting existing tools for a repeatable task, such as routing new enquiries to the right inbox.", outside: "Software subscriptions, hosting and custom integrations are separate.", ask: "Which tools are involved, what starts the task, and what should happen next?" },
];

export default function ChristmasPage() {
  return (
    <div data-aethyl-campaign="christmas">
      <PageHero
        eyebrow="Christmas at Aethyl · 19–25 December"
        title={<>Christmas offers for <em>small businesses.</em></>}
        intro={<p>Merry Christmas from Aethyl. Explore website, app, marketing and automation packages for UAE small businesses, or use the checklist below to get your website and enquiry process ready for January.</p>}
        actions={<Link href="#christmas-offers" className={buttonVariants({ variant: "audit", size: "lg" })}>See the Christmas offers <ArrowUpRight aria-hidden="true" /></Link>}
        visual={<div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-blue-deep"><Image src={image} alt="Warm Christmas lights and ornaments on a tree" fill sizes="(min-width: 1024px) 520px, 98vw" className="object-cover object-[60%_46%]" preload /></div>}
        current="Christmas"
        crumbs={[]}
      />
      <section id="christmas-offers" className="satin-light scroll-mt-28 py-12 sm:py-20" aria-labelledby="christmas-offers-heading">
        <div className="container-page">
          <h2 id="christmas-offers-heading" className="font-display text-2xl font-semibold sm:text-4xl">Seven Christmas offers for UAE businesses</h2>
          <p className="mt-3 max-w-[68ch] text-muted-foreground">Pick the package closest to what you need and send us a short brief. These are enquiries, not online purchases. We confirm fit, the agreed scope, timing, third-party charges and any applicable VAT in your written quote before you commit.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.slug} id={offer.slug} className="flex scroll-mt-28 flex-col rounded-xl border border-border bg-white p-5 sm:p-6">
                <h3 className="text-lg font-semibold leading-snug">{offer.title}</h3>
                <p className="mt-2 font-display text-2xl font-semibold text-blue">{offer.price} <span className="font-sans text-xs font-normal text-muted-foreground">{offer.cadence}</span></p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{offer.scope}</p>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">{offer.outside}</p>
                <a className="mt-auto inline-flex min-h-10 w-fit items-center gap-2 rounded-sm font-semibold text-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Christmas enquiry: ${offer.title}`)}&body=${encodeURIComponent(`Hello Aethyl,\r\n\r\n${offer.ask}\r\n\r\n`)}`} aria-label={`Enquire about ${offer.title}`}>Enquire about this offer <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="christmas-checklist" className="satin-light scroll-mt-28 py-12 sm:py-20">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold sm:text-4xl">Three checks before the break</h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {checklist.map((item, i)=><li key={item.title} className="rounded-xl border border-border bg-white px-6 py-5"><span className="text-sm font-semibold text-blue">0{i + 1}</span><h3 className="mt-3 text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="container-page py-12 sm:py-18">
        <h2 className="font-display text-2xl font-semibold sm:text-4xl">Planning a project for January?</h2>
        <p className="mt-3 max-w-[65ch] text-muted-foreground">See what goes into a small-business website, browse our mobile app development service, or tell us what you want customers to do differently. Aethyl can help you work out the right first step.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/#website-launch-package" className={buttonVariants({ variant: "outline" })}>Website launch package</Link>
          <Link href="/services/mobile-app-development" className={buttonVariants({ variant: "outline" })}>Mobile app development</Link>
          <a href={`mailto:${CONTACT.email}?subject=January%20project%20enquiry`} className={buttonVariants({ variant: "audit" })}>Talk to Aethyl <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
    </div>
  );
}
