import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, FileText, MessagesSquare, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import FAQList, { faqJsonLd } from "@/components/FAQList";
import AuditCTA from "@/components/AuditCTA";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "How We Work: Free Call, Fixed Scope, Weekly Delivery",
  description:
    "How Aethyl Global works: a free 30-minute call, a written scope and fixed quote, delivery you can see every week, and support after launch.",
  alternates: { canonical: "/process" },
  openGraph: { url: "/process", title: "How we work | Aethyl Global" },
};

const promises = [
  { icon: MessagesSquare, title: "One point of contact", text: "One person who knows your project and answers your questions, start to finish." },
  { icon: FileText, title: "Written scope, fixed quote", text: "You know what you get, when and for how much before any work starts." },
  { icon: CalendarCheck, title: "Progress every week", text: "Software ships in weekly releases you can see; marketing and finance report on a set schedule." },
  { icon: ShieldCheck, title: "You own the work", text: "Code, designs, accounts and data are yours, with documented handover if you ever move on." },
];

const faqs = [
  {
    q: "What happens in the free 30-minute call?",
    a: "We learn how your business runs today and where you need help, then recommend what to tackle first with a rough scope and budget range. No cost, no obligation.",
  },
  {
    q: "How long until we receive a quote?",
    a: "Usually within a few working days of the call, as a written scope with timeline and fixed price.",
  },
  {
    q: "Do you work in fixed price or hourly?",
    a: "Most projects are fixed price against a written scope. Ongoing work, such as marketing, bookkeeping or support, is a monthly retainer.",
  },
  {
    q: "How are accounting and tax handled?",
    a: "They are delivered with trusted accounting and tax partners. We coordinate the work and stay your point of contact.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on to support and improve what we delivered, on a plan that suits your needs.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        crumbs={[]}
        current="Process"
        eyebrow="How we work"
        title={
          <>
            No long discovery phase. <em>A clear plan, then results.</em>
          </>
        }
        intro="A free call, a written scope with a fixed quote, delivery you can see every week, and support after launch."
        actions={
          <Link href="/contact?from=process" className="inline-flex h-12 items-center gap-2.5 rounded-sm bg-blue px-5 text-[14px] font-medium text-white hover:bg-blue/90">
            Book the free call
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="theme-dark satin-dark py-14 sm:py-20">
        <div className="container-page">
          <p className="label">Our promises</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <li key={p.title} data-reveal className={i === 0 ? "rounded-2xl bg-lime p-7 text-ink" : "rounded-2xl border border-white/10 bg-white/[0.04] p-7"}>
                <p.icon className={i === 0 ? "size-5" : "size-5 text-lime"} aria-hidden="true" />
                <h2 className="mt-6 text-[18px] font-semibold leading-tight">{p.title}</h2>
                <p className={i === 0 ? "mt-2 text-[14.5px] leading-relaxed text-ink/75" : "mt-2 text-[14.5px] leading-relaxed text-muted-foreground"}>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process index="01" />

      <section className="border-t py-14 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <p className="label">FAQ</p>
            <h2 className="font-display mt-3 text-[28px] leading-[1.12] sm:text-[40px]">
              Working with us, <em>answered</em>
            </h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      <AuditCTA from="process" />
      <JsonLd data={[faqJsonLd(faqs)]} />
    </>
  );
}
