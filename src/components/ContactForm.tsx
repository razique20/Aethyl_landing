"use client";

import { CUSTOM_LEAD_INTAKE, NATIVE_LEAD_ENDPOINT, useLeadIntake } from "@/lib/lead-intake";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { buttonVariants } from "./ui";
import { CONTACT } from "@/lib/site";
import { trackLead, trackLeadError } from "@/lib/analytics";
import { recentServiceGroups } from "@/components/RecentServiceChoices";

const needs = [
  "Custom dashboard",
  "CRM",
  "Mobile app",
  "Automation / AI agents",
  "Website or web app",
  "Marketing",
  "Accounting",
  "Tax (UAE)",
  "Not sure yet",
];

const field =
  "flex h-11 w-full rounded-sm border border-input bg-white px-3 py-2 text-sm placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const label = "mb-2 block text-sm font-medium";

/**
 * Posts to Formspree. With JavaScript it submits via fetch and routes to
 * /thank-you; without it, the native form POST still works.
 */
export default function ContactForm({ defaultNeed }: { defaultNeed?: string }) {
  const submitLead = useLeadIntake("contact");
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Links can pre-select a need (?need=Marketing) and record where the
  // visitor came from (?from=home-services-tax), sent along as "source".
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const need = params.get("need");
    if (need) {
      const box = Array.from(form.querySelectorAll<HTMLInputElement>('input[name="need"]')).find((b) => b.value === need);
      if (box) {
        box.checked = true;
        const details = box.closest("details");
        if (details) details.open = true;
      }
    }
    const from = params.get("from");
    const source = form.querySelector<HTMLInputElement>('input[name="source"]');
    if (from && source) source.value = from.slice(0, 80);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const data = new FormData(e.currentTarget);
    data.set("needs", data.getAll("need").join(", "));
    data.delete("need");

    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({
        form_source: String(data.get("source") || "contact-page"),
        form_name: "contact-page",
        service: String(data.get("needs") || ""),
        budget: String(data.get("budget") || ""),
      });
      router.push("/thank-you");
    } catch {
      trackLeadError("contact-page", "send failed");
      setError(`Something went wrong. Please try again, or email ${CONTACT.email}.`);
      setSubmitting(false);
    }
  }

  function interestChip(need: string) {
    return (
      <label key={need} className="cursor-pointer border border-input px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent has-checked:border-lime has-checked:bg-lime has-checked:text-ink has-focus-visible:ring-2 has-focus-visible:ring-ring">
        <input type="checkbox" name="need" value={need} defaultChecked={need === defaultNeed} className="sr-only" />
        {need}
      </label>
    );
  }

  return (
    <form
      ref={formRef}
      action={NATIVE_LEAD_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-white p-6 shadow-[0_30px_80px_-50px_rgba(10,10,11,0.35)] sm:p-8"
    >
      {CUSTOM_LEAD_INTAKE && <input name="company_website" type="text" autoComplete="off" tabIndex={-1} hidden />}
      <input type="hidden" name="_subject" value="Free 30-minute call request — aethyl.com" />
      <input type="hidden" name="source" defaultValue="" />

      <div className="mb-6">
        <h2 className="font-display text-[24px]">Book your free <em>call</em></h2>
        <p className="mt-1 text-sm text-muted-foreground">
          We&apos;ll reply within one working day to schedule a time.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Name</label>
          <input id="cf-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>Company</label>
          <input id="cf-company" name="company" autoComplete="organization" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-email" className={label}>Work email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={field}
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={label}>What do you need help with?</legend>
          <div className="flex flex-wrap gap-2">{needs.map(interestChip)}</div>
          <details className="mt-3 rounded-sm border border-input px-3" open={defaultNeed && recentServiceGroups.some(({ options }) => options.some(({ label }) => label === defaultNeed)) ? true : undefined}>
            <summary className="cursor-pointer py-2.5 text-sm font-medium">UAE business, ELV &amp; fiber services</summary>
            <div className="space-y-3 pb-3">
              {recentServiceGroups.map(({ title, options }) => (
                <fieldset key={title}>
                  <legend className="mb-1.5 text-xs font-semibold text-muted-foreground">{title}</legend>
                  <div className="flex flex-wrap gap-2">{options.map(({ label }) => interestChip(label))}</div>
                </fieldset>
              ))}
            </div>
          </details>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={label}>What would you like to improve?</label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            placeholder="e.g. We need a CRM for our sales team and help with monthly bookkeeping."
            className={`${field} h-auto min-h-[110px] resize-y`}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-5 border border-foreground/40 px-3 py-2 text-sm text-foreground">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={buttonVariants({ variant: "audit", size: "lg", className: "mt-6 w-full" })}
      >
        {submitting ? "Sending…" : "Book my free 30-minute call"}
      </button>
      <p className="mt-3 text-center text-xs text-subtle">No cost, no obligation, no spam.</p>
    </form>
  );
}
