"use client";

import { CUSTOM_LEAD_INTAKE, useLeadIntake } from "@/lib/lead-intake";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, Mail, X } from "lucide-react";
import { buttonVariants, cn } from "./ui";
import { EMAILS, mailtoTeam } from "@/lib/site";
import { trackLead, trackLeadError } from "@/lib/analytics";
import { RecentServiceOptions } from "@/components/RecentServiceChoices";

/** One tap fills the message box; visitors can edit it before sending. */
const presets = [
  { label: "Website or app quote", text: "Hi Aethyl team, I'd like a quote for a new website or app. Here's a bit about my business and what I need:" },
  { label: "Dashboard or CRM", text: "Hi Aethyl team, we're looking for a custom dashboard or CRM. Today we manage things with:" },
  { label: "Marketing help", text: "Hi Aethyl team, I'd like help with social media and marketing to bring in more enquiries. Our business is:" },
  { label: "Accounting & UAE tax", text: "Hi Aethyl team, I need support with bookkeeping, VAT or corporate tax in the UAE. Our situation:" },
  { label: "Book a free call", text: "Hi Aethyl team, I'd like to book the free 30-minute call. Good times for me are:" },
];

const field =
  "w-full rounded-sm border border-input bg-white px-3 text-[14px] placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Floating "Email us" button on the right edge. Opens a small panel with
 * preset messages and a three-field form that posts to Formspree, with a
 * plain mailto fallback for anyone who prefers their own email app.
 */
export default function EmailWidget() {
  const pathname = usePathname();
  const submitLead = useLeadIntake("email-widget");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [service, setService] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();

  // Escape closes; focus moves into the panel on open and back on close.
  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>("button[data-preset]");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname === "/contact" || pathname === "/thank-you") return null;

  const pick = (text: string) => {
    setMessage(text + " ");
    requestAnimationFrame(() => {
      const box = messageRef.current;
      if (!box) return;
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({ form_source: String(data.get("source") || "email-widget"), form_name: "email-widget" });
      setStatus("sent");
      setMessage("");
      setService("");
    } catch {
      trackLeadError("email-widget", "send failed");
      setStatus("error");
    }
  }

  const mailto = mailtoTeam("Enquiry from aethyl.com", [service && `Service: ${service}`, message || (service ? `Hi Aethyl team, I would like to ask about ${service}.` : presets[0].text)].filter(Boolean).join("\n\n"));

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="email-widget"
        aria-label={open ? "Close email form" : "Email us"}
        className={cn(
          "fixed bottom-[76px] right-4 z-40 inline-flex size-12 items-center justify-center gap-2 rounded-full bg-ink text-white shadow-[0_14px_40px_-12px_rgba(10,10,11,0.6)] ring-1 ring-white/10 transition-transform duration-300 active:scale-95",
          "md:bottom-6 md:right-6 md:h-12 md:w-auto md:rounded-sm md:px-5 md:text-[14px] md:font-semibold xl:right-16"
        )}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Mail className="size-5 text-lime" aria-hidden="true" />}
        <span className="hidden md:inline">{open ? "Close" : "Email us"}</span>
      </button>

      <div
        ref={panelRef}
        id="email-widget"
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        hidden={!open}
        className="fixed bottom-[136px] right-4 z-40 w-[min(380px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-white shadow-[0_30px_80px_-30px_rgba(10,10,11,0.55)] md:bottom-[88px] md:right-6 xl:right-16"
      >
        <div className="theme-dark satin-dark px-5 py-4">
          <p id={titleId} className="font-display text-[20px] leading-tight">
            Email <em>us</em>
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">Pick a message or write your own. We reply within one working day.</p>
        </div>

        {status === "sent" ? (
          <div className="px-5 py-8 text-center">
            <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-lime text-ink">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-[16px] font-semibold">Thanks, your message is on its way.</p>
            <p className="mt-1 text-[14px] text-muted-foreground">We&apos;ll be in touch within one working day.</p>
            <button type="button" onClick={() => setStatus("idle")} className={buttonVariants({ variant: "outline", size: "sm", className: "mt-5" })}>
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="max-h-[min(560px,calc(100dvh-220px))] overflow-y-auto px-5 py-4">
            {CUSTOM_LEAD_INTAKE && <input name="company_website" type="text" autoComplete="off" tabIndex={-1} hidden />}
            <input type="hidden" name="_subject" value="Email us widget — aethyl.com" />
            <input type="hidden" name="source" value={`email-widget:${pathname}`} />

            <p className="text-[12px] font-medium text-muted-foreground">Quick messages</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <li key={p.label}>
                  <button
                    type="button"
                    data-preset
                    onClick={() => pick(p.text)}
                    className={cn(
                      "rounded-sm border px-2.5 py-1.5 text-[12px] font-medium transition-colors",
                      message.startsWith(p.text) ? "border-ink bg-lime text-ink" : "border-border bg-muted/60 hover:border-foreground"
                    )}
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>

            <label className="mt-4 block text-[13px] font-medium" htmlFor="ew-service">Service (optional)</label>
            <select id="ew-service" name="needs" value={service} onChange={(e) => setService(e.target.value)} className={cn(field, "mt-1.5 h-10")}>
              <option value="">Choose a recent service</option>
              <RecentServiceOptions />
            </select>

            <label className="mt-4 block text-[13px] font-medium" htmlFor="ew-message">Message</label>
            <textarea
              ref={messageRef}
              id="ew-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you need help with…"
              className={cn(field, "mt-1.5 resize-none py-2.5 leading-relaxed")}
            />

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[13px] font-medium" htmlFor="ew-name">Name</label>
                <input id="ew-name" name="name" required autoComplete="name" className={cn(field, "mt-1.5 h-10")} />
              </div>
              <div>
                <label className="block text-[13px] font-medium" htmlFor="ew-email">Email</label>
                <input id="ew-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={cn(field, "mt-1.5 h-10")} />
              </div>
            </div>

            {status === "error" && (
              <p role="alert" className="mt-3 text-[13px] text-red-600">
                Something went wrong. Please try again, or email us directly below.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className={buttonVariants({ variant: "audit", className: "mt-4 w-full disabled:opacity-60" })}
            >
              {status === "sending" ? "Sending…" : "Send message"}
              <ArrowUpRight aria-hidden="true" />
            </button>
            <p className="mt-3 text-center text-[12px] text-muted-foreground">
              Prefer your own email app?{" "}
              <a href={mailto} className="font-medium text-foreground underline underline-offset-2">
                {EMAILS[0]}
              </a>
            </p>
          </form>
        )}
      </div>
    </>
  );
}
