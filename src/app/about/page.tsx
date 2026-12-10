import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import About from "@/components/home/About";
import OnePartner from "@/components/home/OnePartner";
import Audience from "@/components/home/Audience";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import AuditCTA from "@/components/AuditCTA";
import JsonLd from "@/components/JsonLd";
import { pillars } from "@/data/services";

export const metadata: Metadata = {
  title: "About Aethyl Global: One Partner for Software, Marketing, Accounting & Tax",
  description:
    "Aethyl Global is a remote business services company helping growing businesses with software, marketing, and accounting and tax delivered with trusted partners.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | Aethyl Global" },
};

const faqs = [
  {
    q: "What kind of company is Aethyl Global?",
    a: "A business services company. We build software and run marketing ourselves, and deliver accounting and tax with trusted partners, so growing businesses have one partner instead of several.",
  },
  {
    q: "Where is your team based?",
    a: "Our team works remotely and serves clients across the Middle East, India, Europe and the Americas, over video calls and shared tools, in your time zone where it matters.",
  },
  {
    q: "Who do you work with?",
    a: "Mostly small and growing businesses that have outgrown spreadsheets, scattered suppliers or a website that does not bring in work.",
  },
  {
    q: "How do we start?",
    a: "Book a free 30-minute call. We learn how your business runs, recommend what to tackle first and send a clear written scope if you want to go ahead.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[]}
        current="About"
        eyebrow="About Aethyl"
        title={
          <>
            Every service a growing business needs. <em>One partner.</em>
          </>
        }
        intro="We help growing businesses with software, marketing, accounting and tax, with one point of contact instead of four separate firms."
        actions={
          <Link href="/process" className="inline-flex h-12 items-center gap-2.5 rounded-sm border border-foreground/30 px-5 text-[14px] font-medium hover:border-foreground">
            How we work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />
      <About />
      <OnePartner />

      <section className="satin-light py-14 sm:py-24">
        <div className="container-page">
          <p className="label">What we do</p>
          <h2 className="font-display mt-3 text-[28px] leading-[1.12] sm:text-[40px]">
            Four areas, <em>one team to call</em>
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <li key={p.id}>
                <Link
                  href={p.href ?? "/services"}
                  className={
                    i === 0
                      ? "group flex h-full flex-col justify-between gap-8 rounded-2xl bg-foreground p-7 text-background"
                      : "group flex h-full flex-col justify-between gap-8 rounded-2xl border bg-white p-7 hover:border-foreground"
                  }
                >
                  <span>
                    <span className="block text-[20px] font-semibold">{p.name}</span>
                    <span className={i === 0 ? "mt-2 block text-[14px] leading-relaxed text-background/65" : "mt-2 block text-[14px] leading-relaxed text-muted-foreground"}>
                      {p.description}
                    </span>
                  </span>
                  <ArrowUpRight className={i === 0 ? "size-4 text-lime" : "size-4 text-subtle group-hover:text-foreground"} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Audience />

      <section className="border-t py-14 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <p className="label">FAQ</p>
            <h2 className="font-display mt-3 text-[28px] leading-[1.12] sm:text-[40px]">
              About us, <em>answered</em>
            </h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      <AuditCTA from="about" />
      <JsonLd data={[faqJsonLd(faqs)]} />
    </>
  );
}
