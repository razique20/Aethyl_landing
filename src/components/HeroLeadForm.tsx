"use client";

import { CUSTOM_LEAD_INTAKE, useLeadIntake } from "@/lib/lead-intake";

import { useState } from "react";
import EnquiryFormFallback, { useEnquiryFormReady } from "./EnquiryFormFallback";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { buttonVariants, cn } from "./ui";
import { EMAILS } from "@/lib/site";
import { trackLead, trackLeadError } from "@/lib/analytics";
import { RecentServiceOptions } from "@/components/RecentServiceChoices";

const NEEDS = ["Website or app", "Dashboard / CRM", "Automation / AI", "Marketing", "Accounting", "UAE tax", "Not sure yet"];

const field =
  "h-11 w-full rounded-sm border border-input bg-white px-3 text-[14px] placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Compact lead form for page heroes (services pages). Three required fields,
 * the service pre-selected, posts to Formspree and goes to /thank-you.
 */
export default function HeroLeadForm({
  title = "Get a free quote",
  defaultNeed,
  source,
}: {
  title?: string;
  defaultNeed?: string;
  source: string;
}) {
  const ready = useEnquiryFormReady();
  const submitLead = useLeadIntake("service-hero");
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError(false);
    const data = new FormData(e.currentTarget);
    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({ form_source: source, form_name: "hero-lead-form", service: String(data.get("needs") || defaultNeed || "") });
      router.push("/thank-you");
    } catch {
      trackLeadError(source, "send failed");
      setError(true);
      setSending(false);
    }
  }

  const needs = defaultNeed && !NEEDS.includes(defaultNeed) ? [defaultNeed, ...NEEDS] : NEEDS;

  if (!ready) return <EnquiryFormFallback title={title} />;

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      className="relative rounded-2xl border border-border bg-white p-5 shadow-[0_30px_80px_-40px_rgba(10,10,11,0.45)] sm:p-7"
    >
      {CUSTOM_LEAD_INTAKE && <input name="company_website" type="text" autoComplete="off" tabIndex={-1} hidden />}
      <input type="hidden" name="_subject" value={`${title} — aethyl.com`} />
      <input type="hidden" name="source" value={source} />

      <span className="absolute -top-3 left-5 rounded-sm bg-lime px-2.5 py-1 text-[12px] font-semibold text-ink sm:left-7">
        Reply within 1 working day
      </span>
      <p className="font-display mt-1 text-[22px] leading-tight sm:text-[24px]">{title}</p>
      <p className="mt-1 text-[13px] text-muted-foreground">Tell us a little and we&apos;ll come back with next steps.</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${source}-name`} className="mb-1.5 block text-[13px] font-semibold">Name *</label>
          <input id={`${source}-name`} name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${source}-email`} className="mb-1.5 block text-[13px] font-semibold">Work email *</label>
          <input id={`${source}-email`} name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
        </div>
      </div>
      <div className="mt-3">
        <label htmlFor={`${source}-need`} className="mb-1.5 block text-[13px] font-semibold">I need help with</label>
        <select id={`${source}-need`} name="needs" defaultValue={defaultNeed ?? ""} className={field}>
          <option value="" disabled>Choose a service</option>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
          <RecentServiceOptions exclude={defaultNeed} />
        </select>
      </div>
      <div className="mt-3">
        <label htmlFor={`${source}-msg`} className="mb-1.5 block text-[13px] font-semibold">
          Project details <span className="font-normal text-subtle">(optional)</span>
        </label>
        <textarea id={`${source}-msg`} name="message" rows={2} placeholder="A line or two about what you need" className={cn(field, "h-auto resize-none py-2.5")} />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[13px] text-red-600">
          Something went wrong. Please try again, or email {EMAILS[0]}.
        </p>
      )}

      <button type="submit" disabled={sending} className={buttonVariants({ variant: "audit", size: "lg", className: "mt-4 w-full disabled:opacity-60" })}>
        {sending ? "Sending…" : "Get my free quote"}
        <ArrowUpRight aria-hidden="true" />
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-muted-foreground">
        <Check className="size-3.5 text-blue" aria-hidden="true" />
        Free 30-minute call · No obligation · No spam
      </p>
    </form>
  );
}
