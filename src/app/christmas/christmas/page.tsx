import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { buttonVariants } from "@/components/ui";
import { CONTACT, SITE_NAME, SITE_URL } from "@/lib/site";

const path = "/christmas";
const title = "Christmas website and enquiry checklist for small businesses";
const description = "A practical Christmas checklist from Aethyl for checking holiday website information, routing enquiries and planning website or app work for January.";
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

export default function ChristmasPage() {
  return (
    <div data-aethyl-campaign="christmas">
      <PageHero
        eyebrow="Christmas at Aethyl · 19–25 December"
        title={<>A Christmas checklist for your <em>business website.</em></>}
        intro={<p>Wishing you a Merry Christmas from Aethyl. If your business is staying open or taking a break, these three checks help customers reach you and give your team a clearer start in January.</p>}
        actions={<Link href="#christmas-checklist" className={buttonVariants({ variant: "audit", size: "lg" })}>See the checklist <ArrowUpRight aria-hidden="true" /></Link>}
        visual={<div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-blue-deep"><Image src={image} alt="Warm Christmas lights and ornaments on a tree" fill sizes="(min-width: 1024px) 520px, 98vw" className="object-cover object-[60%_46%]" preload /></div>}
        current="Christmas"
        crumbs={[]}
      />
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
