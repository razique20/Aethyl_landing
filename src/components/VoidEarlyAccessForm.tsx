"use client";

import { CUSTOM_LEAD_INTAKE, NATIVE_LEAD_ENDPOINT, useLeadIntake } from "@/lib/lead-intake";

import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "./ui";
import { CONTACT } from "@/lib/site";
import { trackLead, trackLeadError } from "@/lib/analytics";
import { RecentServiceOptions } from "@/components/RecentServiceChoices";

const useCases = [
  "Scheduling & meetings",
  "Customer support",
  "Data entry & ops",
  "Sales & CRM",
  "Finance & reporting",
  "Something else",
];

const teamSizes = ["Just me", "2–10", "11–50", "51–200", "200+"];

const field =
  "flex h-11 w-full rounded-sm border border-input bg-white px-3 py-2 text-sm placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const label = "mb-2 block text-sm font-medium";
const chip =
  "cursor-pointer border border-input px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent has-checked:border-lime has-checked:bg-lime has-checked:text-ink has-focus-visible:ring-2 has-focus-visible:ring-ring";

/**
 * Void AI early access request. Posts to Formspree with its own subject line.
 * With JavaScript it shows an inline confirmation; without it, the native POST still works.
 */
export default function VoidEarlyAccessForm() {
  const submitLead = useLeadIntake("void-early-access");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // ?from=linkedin is sent along as "source".
  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get("from");
    const source = formRef.current?.querySelector<HTMLInputElement>('input[name="source"]');
    if (from && source) source.value = from.slice(0, 80);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const data = new FormData(e.currentTarget);
    data.set("use_cases", data.getAll("use_case").join(", "));
    data.delete("use_case");

    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({
        form_source: String(data.get("source") || "void-early-access"),
        form_name: "void-early-access",
        service: "Void AI early access",
      });
      setDone(true);
    } catch {
      trackLeadError("void-early-access", "send failed");
      setError(`Something went wrong. Please try again, or email ${CONTACT.email}.`);
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-border bg-white p-6 text-center shadow-[0_30px_80px_-50px_rgba(10,10,11,0.35)] sm:p-10"
      >
        <h2 className="font-display text-[26px]">You&apos;re on the <em>list.</em></h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Thanks for requesting early access to Void AI. We&apos;ll email you when your invite is ready, usually
          within a few working days.
        </p>
      </div>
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
      <input type="hidden" name="_subject" value="Void AI early access request — aethyl.com" />
      <input type="hidden" name="form" value="void-early-access" />
      <input type="hidden" name="source" defaultValue="" />

      <div className="mb-6">
        <h2 className="font-display text-[24px]">Request early <em>access</em></h2>
        <p className="mt-1 text-sm text-muted-foreground">Takes under a minute. We invite teams in small batches.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="va-name" className={label}>Name</label>
          <input id="va-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="va-company" className={label}>Company</label>
          <input id="va-company" name="company" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="va-email" className={label}>Work email</label>
          <input
            id="va-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="va-role" className={label}>Role</label>
          <input id="va-role" name="role" autoComplete="organization-title" placeholder="e.g. Head of Ops" className={field} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={label}>Team size</legend>
          <div className="flex flex-wrap gap-2">
            {teamSizes.map((size) => (
              <label key={size} className={chip}>
                <input type="radio" name="team_size" value={size} className="sr-only" />
                {size}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="sm:col-span-2">
          <legend className={label}>What would you automate first?</legend>
          <div className="flex flex-wrap gap-2">
            {useCases.map((u) => (
              <label key={u} className={chip}>
                <input type="checkbox" name="use_case" value={u} className="sr-only" />
                {u}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="va-service" className={label}>Also interested in another Aethyl service? (optional)</label>
          <select id="va-service" name="needs" defaultValue="" className={field}>
            <option value="">No additional service</option>
            <RecentServiceOptions />
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="va-message" className={label}>Tell us about the workflow (optional)</label>
          <textarea
            id="va-message"
            name="message"
            rows={4}
            placeholder="e.g. Every new client means updating the CRM, creating a project and booking a kickoff call by hand."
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
        {submitting ? "Sending…" : "Request early access"}
      </button>
      <p className="mt-3 text-center text-xs text-subtle">Free during early access. No spam.</p>
    </form>
  );
}
