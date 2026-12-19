"use client";

import { CUSTOM_LEAD_INTAKE, useLeadIntake } from "@/lib/lead-intake";

import { useState } from "react";
import EnquiryFormFallback, { useEnquiryFormReady } from "@/components/EnquiryFormFallback";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { SectionLabel, buttonVariants, cn } from "@/components/ui";
import { EMAILS, mailtoTeam } from "@/lib/site";
import { trackLead, trackLeadError } from "@/lib/analytics";
import { recentServiceGroups } from "@/components/RecentServiceChoices";

const services = ["Website or app", "Dashboard / CRM", "Automation / AI", "Marketing", "Accounting", "UAE tax", "Not sure yet"];
const budgets = ["Under $2k", "$2k–$10k", "$10k–$30k", "$30k+", "Not sure"];

const field =
  "h-12 w-full rounded-sm border border-input bg-white px-3.5 text-[15px] placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const lbl = "mb-2 block text-[13px] font-semibold";

/**
 * Home-page enquiry form. Posts to Formspree (the team inbox). When "Also
 * send as an email to the team" is ticked, it then opens the visitor's own
 * email app with the same details addressed to both team inboxes.
 */
export default function EnquiryForm() {
  const ready = useEnquiryFormReady();
  const submitLead = useLeadIntake("home-enquiry");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("services", picked.join(", ") || "Not specified");
    const sendEmail = data.get("email_team") === "yes";
    setStatus("sending");
    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({
        form_source: String(data.get("source") || "home-enquiry-form"),
        form_name: "home-enquiry",
        service: String(data.get("services") || ""),
        budget: String(data.get("budget") || ""),
      });
      if (sendEmail) {
        const body = [
          "Hi Aethyl team,",
          "",
          String(data.get("message") || ""),
          "",
          `Name: ${data.get("name")}`,
          `Email: ${data.get("email")}`,
          data.get("company") ? `Company: ${data.get("company")}` : "",
          `Services: ${data.get("services")}`,
          data.get("budget") ? `Budget: ${data.get("budget")}` : "",
        ].filter((l) => l !== null).join("\n");
        window.location.href = mailtoTeam(`Enquiry from ${data.get("name")} — aethyl.com`, body);
      }
      setStatus("sent");
      form.reset();
      setPicked([]);
    } catch {
      trackLeadError("home-enquiry-form", "send failed");
      setStatus("error");
    }
  }

  const recentSelected = picked.filter((service) => !services.includes(service)).length;

  function serviceChip(s: string) {
    const on = picked.includes(s);
    return (
      <button
        key={s}
        type="button"
        aria-pressed={on}
        onClick={() => toggle(s)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 text-[13px] font-medium transition-colors",
          on ? "border-ink bg-ink text-white" : "border-input bg-white hover:border-foreground"
        )}
      >
        {on && <Check className="size-3.5 text-lime" aria-hidden="true" />}
        {s}
      </button>
    );
  }

  return (
    <section id="enquire" className="satin-light scroll-mt-16 py-14 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionLabel>Start a project</SectionLabel>
          <h2 data-split className="font-display mt-4 text-[28px] leading-[1.12] text-balance sm:text-[44px]">
            Tell us what you need. <em>We&apos;ll reply in a day.</em>
          </h2>
          <p className="mt-5 max-w-md text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground">
            Share a few details and the right person on our team will get back to you with next steps, a rough scope and a time for a free 30-minute call.
          </p>
          <ul className="mt-8 space-y-3 text-[15px]">
            {["No obligation, no spam", "One point of contact for every service", "Clients across the GCC, India, Europe and the Americas"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-xl bg-white p-5">
            <p className="text-[13px] font-semibold">Or email the team directly</p>
            <ul className="mt-2 space-y-1.5">
              {EMAILS.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="inline-flex items-center gap-2 text-[15px] font-medium hover:text-blue">
                    <Mail className="size-4 text-blue" aria-hidden="true" />
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_30px_80px_-50px_rgba(10,10,11,0.45)] sm:p-9">
          {!ready ? <EnquiryFormFallback /> : status === "sent" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-lime text-ink">
                <Check className="size-7" aria-hidden="true" />
              </span>
              <p className="font-display mt-6 text-[28px]">Thanks, we&apos;ve <em>got it.</em></p>
              <p className="mt-3 max-w-sm text-[15px] text-muted-foreground">
                Your details are with our team. We&apos;ll reply within one working day.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className={buttonVariants({ variant: "outline", className: "mt-7" })}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form method="post" onSubmit={onSubmit}>
              {CUSTOM_LEAD_INTAKE && <input name="company_website" type="text" autoComplete="off" tabIndex={-1} hidden />}
              <input type="hidden" name="_subject" value="New enquiry from the home page — aethyl.com" />
              <input type="hidden" name="source" value="home-enquiry-form" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="eq-name" className={lbl}>Your name *</label>
                  <input id="eq-name" name="name" required autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="eq-email" className={lbl}>Work email *</label>
                  <input id="eq-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="eq-company" className={lbl}>Company</label>
                  <input id="eq-company" name="company" autoComplete="organization" className={field} />
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className={lbl}>What can we help with?</legend>
                <div className="flex flex-wrap gap-2">{services.map(serviceChip)}</div>
                <details className="mt-3 rounded-sm border border-input px-3">
                  <summary className="cursor-pointer py-2.5 text-sm font-medium">
                    UAE business, ELV &amp; fiber services{recentSelected > 0 && ` (${recentSelected} selected)`}
                  </summary>
                  <div className="space-y-3 pb-3">
                    {recentServiceGroups.map(({ title, options }) => (
                      <fieldset key={title}>
                        <legend className="mb-1.5 text-xs font-semibold text-muted-foreground">{title}</legend>
                        <div className="flex flex-wrap gap-2">{options.map(({ label }) => serviceChip(label))}</div>
                      </fieldset>
                    ))}
                  </div>
                </details>
              </fieldset>

              <div className="mt-6">
                <label htmlFor="eq-budget" className={lbl}>Budget (optional)</label>
                <select id="eq-budget" name="budget" defaultValue="" className={field}>
                  <option value="">Select a range</option>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <label htmlFor="eq-message" className={lbl}>Project details *</label>
                <textarea
                  id="eq-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="A few lines about your business and what you'd like to achieve."
                  className={cn(field, "h-auto resize-none py-3 leading-relaxed")}
                />
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-muted/50 p-4 text-[14px] has-[:checked]:border-ink has-[:checked]:bg-lime/25">
                <input type="checkbox" name="email_team" value="yes" className="mt-0.5 size-[18px] shrink-0 accent-[#1b34c0]" />
                <span>
                  <span className="font-semibold">Also send this as an email to the team</span>
                  <span className="mt-0.5 block text-[13px] text-muted-foreground">
                    Opens your email app with your details, addressed to {EMAILS.join(" and ")}.
                  </span>
                </span>
              </label>

              {status === "error" && (
                <p role="alert" className="mt-4 text-[14px] text-red-600">
                  Something went wrong. Please try again, or email {EMAILS[0]}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className={buttonVariants({ variant: "audit", size: "lg", className: "mt-6 w-full disabled:opacity-60" })}
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
                <ArrowUpRight aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-[12px] text-muted-foreground">
                We only use your details to reply to this enquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
