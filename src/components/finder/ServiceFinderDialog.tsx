"use client";

import { CUSTOM_LEAD_INTAKE, useLeadIntake } from "@/lib/lead-intake";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Globe,
  LayoutDashboard,
  Megaphone,
  MessageCircleQuestion,
  ReceiptText,
  Smartphone,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { buttonVariants, cn } from "@/components/ui";
import { haptic } from "@/lib/haptics";
import { CONTACT } from "@/lib/site";
import { trackLead, trackLeadError } from "@/lib/analytics";
import { RecentServiceOptions } from "@/components/RecentServiceChoices";

export interface FinderOption {
  id: string;
  label: string;
  name: string;
  icon: string;
  need: string;
  href: string;
  summary: string;
  highlights: string[];
  partnerNote?: string;
  group?: string;
}

const icons: Record<string, typeof Globe> = {
  dashboard: LayoutDashboard,
  crm: Users,
  mobile: Smartphone,
  automation: Workflow,
  marketing: Megaphone,
  accounting: Calculator,
  tax: ReceiptText,
  website: Globe,
  unsure: MessageCircleQuestion,
};

const teamSizes = ["Just me", "2–10 people", "11–50 people", "50+ people"];


const STORAGE_KEY = "aethyl-finder";
const POPUP_KEY = "aethyl-service-enquiry-v1";
const OPEN_DELAY = 5500;
const COOLDOWN = 7 * 24 * 60 * 60 * 1000;
const SERVICE_PATH = /^\/services\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/;

type ServiceEnquiry = { name: string; path: string };

const field =
  "flex h-11 w-full rounded-sm border border-input bg-white/[0.04] px-3 text-[15px] placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * "What are you looking for?" — a three-step service finder.
 *
 * The full finder opens only from an element with [data-open-finder]. Step 1
 * picks a service, step 2 the team size, step 3 shows how we help with a
 * two-field enquiry form and a link to the full service page (which carries
 * the choice through to its own contact form). The nonmodal enquiry popup
 * offers a shorter, service-specific form on service detail pages.
 */
export default function ServiceFinderDialog({ options }: { options: FinderOption[] }) {
  const submitLead = useLeadIntake("service-finder");
  const router = useRouter();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [enquiry, setEnquiry] = useState<ServiceEnquiry | null>(null);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<FinderOption | null>(null);
  const [team, setTeam] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remember = (value: "seen" | "done") => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "done") localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* private mode: ignore */
    }
  };

  const show = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    setEnquiry(null);
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // One impression per cooldown, including a dismissal or quick navigation.
  // If local storage is blocked, skip the popup instead of nagging.
  useEffect(() => {
    if (!SERVICE_PATH.test(pathname)) return;
    let timer: number;
    const attempt = () => {
      if (document.visibilityState !== "visible" || document.querySelector('dialog[open], [role="dialog"]:not([hidden])')) return;
      if (document.querySelector('[aria-controls="mobile-menu"][aria-expanded="true"]')) return;
      if (document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (window.innerHeight < 420) return;
      try {
        const now = Date.now();
        const last = Number(localStorage.getItem(POPUP_KEY));
        if (last > 0 && now - last < COOLDOWN) return;
        if (document.querySelector('meta[name="robots"][content*="noindex"]')) return;
        const heading = document.querySelector("main h1");
        const name = heading?.textContent?.trim();
        if (!name) return;
        localStorage.setItem(POPUP_KEY, String(now));
        setEnquiry({ name, path: pathname });
      } catch {
        // Storage is unavailable; navigation and the manual finder still work.
      }
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(attempt, OPEN_DELAY);
    };
    const consentChanged = () => {
      setEnquiry(null);
      schedule();
    };
    schedule();
    window.addEventListener("aethyl-consent-change", consentChanged);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("aethyl-consent-change", consentChanged);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [pathname]);

  // Any [data-open-finder] element opens it, and can pre-pick a service.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest?.<HTMLElement>("[data-open-finder]");
      if ((e.target as Element | null)?.closest?.('[aria-controls="email-widget"], [aria-controls="mobile-menu"]')) setEnquiry(null);
      if (!trigger) return;
      e.preventDefault();
      const preset = options.find((o) => o.id === trigger.dataset.openFinder);
      setChoice(preset ?? null);
      setStep(preset ? 1 : 0);
      show();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [options, show]);

  // Native close (Esc, close button, backdrop) all end up here.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setOpen(false);
      remember("seen");
    };
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("close", onClose);
    d.addEventListener("click", onBackdrop);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("click", onBackdrop);
    };
  }, []);

  // Entrance and step transitions.
  useEffect(() => {
    if (!open || !bodyRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    import("gsap").then(({ gsap }) => {
      if (cancelled || !bodyRef.current) return;
      gsap.fromTo(
        bodyRef.current.querySelectorAll("[data-finder-anim]"),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "expo.out", stagger: 0.035, overwrite: true }
      );
    });
    return () => {
      cancelled = true;
    };
  }, [open, step]);

  const pick = (o: FinderOption) => {
    haptic();
    setChoice(o);
    setStep(1);
  };

  const pickTeam = (t: string | null) => {
    haptic();
    setTeam(t);
    setStep(2);
  };

  const pageHref = choice
    ? `${choice.href}${choice.href.includes("#") ? "" : `?from=finder&need=${encodeURIComponent(choice.need)}`}`
    : "/services";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!choice) return;
    setSubmitting(true);
    setError(null);
    const data = new FormData(e.currentTarget);
    data.set("needs", choice.need);
    if (team) data.set("team", team);
    data.set("source", `finder-${choice.id}`);
    data.set("page", pathname);
    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({ form_source: `finder-${choice.id}`, form_name: "service-finder", service: choice.need });
      try {
        localStorage.setItem(STORAGE_KEY, "done");
      } catch {
        /* ignore */
      }
      close();
      router.push("/thank-you");
    } catch {
      trackLeadError(`finder-${choice.id}`, "send failed");
      setError(`Something went wrong. Please try again, or email ${CONTACT.email}.`);
    } finally {
      setSubmitting(false);
    }
  }

  const Icon = choice ? icons[choice.icon] ?? Globe : Globe;

  return (
    <>
    {enquiry?.path === pathname && !open && <ServiceEnquiryPopup enquiry={enquiry} onDismiss={() => setEnquiry(null)} />}
    <dialog
      ref={dialogRef}
      aria-labelledby="finder-title"
      className="finder theme-dark satin-dark m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-y-auto rounded-t-3xl border-t border-white/10 p-0 text-foreground sm:m-auto sm:max-h-[88vh] sm:max-w-[780px] sm:rounded-3xl sm:border"
    >
      <div ref={bodyRef} className="relative p-5 pb-7 sm:p-9">
        {/* Header: progress + close */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex size-9 items-center justify-center rounded-full border border-input text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                aria-label="Back"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
            ) : (
              <span className="mark !size-2.5" aria-hidden="true" />
            )}
            <p className="label">
              Step {step + 1} of 3
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            className="inline-flex size-9 items-center justify-center rounded-full border border-input text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn("h-[3px] rounded-full transition-colors duration-500", i <= step ? "bg-lime" : "bg-white/15")}
            />
          ))}
        </div>

        {/* Step 1: what do you need? */}
        {step === 0 && (
          <div>
            <h2 id="finder-title" data-finder-anim className="font-display mt-7 text-[26px] leading-[1.15] sm:text-[38px]">
              What can we help <em>you with?</em>
            </h2>
            <p data-finder-anim className="mt-3 text-[15px] text-muted-foreground">
              Pick one and we&apos;ll show you how it works with us. Takes 20 seconds.
            </p>
            <button
              data-finder-anim
              type="button"
              onClick={() => {
                const unsure = options.find((o) => o.id === "unsure");
                if (unsure) setChoice(unsure);
                setStep(2);
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[13px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Just want to talk? Book a free 30-minute call
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
            <div className="mt-5 max-w-sm" data-finder-anim>
              <label htmlFor="finder-recent-service" className="mb-1.5 block text-sm font-medium">UAE business, ELV &amp; fiber services</label>
              <select id="finder-recent-service" className={cn(field, "[color-scheme:dark]")}
                value={choice?.group ? choice.need : ""}
                onChange={(event) => {
                  const option = options.find((entry) => entry.group && entry.need === event.target.value);
                  if (option) pick(option);
                }}>
                <option value="">Choose a service</option>
                <RecentServiceOptions />
              </select>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
              {options.filter((o) => !o.group).map((o) => {
                const OIcon = icons[o.icon] ?? Globe;
                const selected = choice?.id === o.id;
                return (
                  <li key={o.id} data-finder-anim className={cn(o.id === "unsure" && "col-span-2 sm:col-span-1")}>
                    <button
                      type="button"
                      onClick={() => pick(o)}
                      aria-pressed={selected}
                      className={cn(
                        "group flex h-full min-h-[96px] w-full flex-col justify-between gap-3 rounded-xl border p-3.5 text-left transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-lime active:scale-[0.98] sm:min-h-[120px] sm:p-4",
                        selected ? "border-lime bg-lime text-ink" : "bg-card",
                        o.id === "unsure" && !selected && "border-dashed"
                      )}
                    >
                      <OIcon
                        className={cn(
                          "size-5 transition-colors",
                          selected ? "text-ink" : "text-muted-foreground group-hover:text-mark"
                        )}
                        aria-hidden="true"
                      />
                      <span className="text-[14px] font-medium leading-snug sm:text-[15px]">{o.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

          </div>
        )}

        {/* Step 2: team size */}
        {step === 1 && choice && (
          <div>
            <p data-finder-anim className="mt-7 inline-flex items-center gap-2 rounded-sm bg-lime px-2.5 py-1 text-[12px] font-semibold text-ink">
              <Icon className="size-3.5" aria-hidden="true" />
              {choice.label}
            </p>
            <h2 id="finder-title" data-finder-anim className="font-display mt-4 text-[26px] leading-[1.15] sm:text-[38px]">
              How big is <em>your team?</em>
            </h2>
            <p data-finder-anim className="mt-3 text-[15px] text-muted-foreground">
              So we can suggest something that fits your size and budget.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 sm:gap-3">
              {teamSizes.map((t) => (
                <li key={t} data-finder-anim>
                  <button
                    type="button"
                    onClick={() => pickTeam(t)}
                    aria-pressed={team === t}
                    className={cn(
                      "flex h-14 w-full items-center justify-between rounded-xl border px-4 text-left text-[15px] font-medium transition-[background-color,border-color] duration-300 hover:border-lime active:scale-[0.99]",
                      team === t ? "border-lime bg-lime text-ink" : "bg-card"
                    )}
                  >
                    {t}
                    <ArrowRight className="size-4 opacity-60" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              data-finder-anim
              type="button"
              onClick={() => pickTeam(null)}
              className="mt-4 text-[14px] text-muted-foreground underline decoration-1 underline-offset-4 hover:text-foreground"
            >
              Skip this
            </button>
          </div>
        )}

        {/* Step 3: how we help + quick enquiry */}
        {step === 2 && choice && (
          <div className="mt-7 grid gap-8 sm:grid-cols-[1fr_1fr] sm:gap-10">
            <div>
              <p data-finder-anim className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-2 rounded-sm bg-lime px-2.5 py-1 text-ink">
                  <Icon className="size-3.5" aria-hidden="true" />
                  {choice.label}
                </span>
                {team && <span className="rounded-sm border border-input px-2.5 py-1">{team}</span>}
              </p>
              <h2 id="finder-title" data-finder-anim className="font-display mt-4 text-[24px] leading-[1.15] sm:text-[32px]">
                Good news. <em>We can help.</em>
              </h2>
              <p data-finder-anim className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {choice.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {choice.highlights.map((h) => (
                  <li key={h} data-finder-anim className="flex gap-3 text-[14px]">
                    <Check className="mt-0.5 size-4 shrink-0 text-mark" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              {choice.partnerNote && (
                <p data-finder-anim className="mt-4 flex items-center gap-2 text-[13px] text-muted-foreground">
                  <span className="mark !size-1.5" aria-hidden="true" />
                  {choice.partnerNote}
                </p>
              )}
              <Link
                data-finder-anim
                href={pageHref}
                onClick={close}
                className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium"
              >
                <span className="link-draw">
                  {choice.id === "unsure" ? "Browse all services" : `See the full ${choice.name.toLowerCase()} page`}
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>

            <form onSubmit={submit} data-finder-anim className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
              {CUSTOM_LEAD_INTAKE && <input name="company_website" type="text" autoComplete="off" tabIndex={-1} hidden />}
              <input type="hidden" name="_subject" value="Service finder enquiry — aethyl.com" />
              <p className="font-display text-[20px] leading-tight">
                Get your free <em>30-minute call</em>
              </p>
              <p className="mt-1.5 text-[13px] text-muted-foreground">We reply within one working day.</p>
              <label htmlFor="finder-name" className="mt-5 mb-1.5 block text-sm font-medium">
                Name
              </label>
              <input id="finder-name" name="name" required autoComplete="name" className={field} />
              <label htmlFor="finder-email" className="mt-4 mb-1.5 block text-sm font-medium">
                Work email
              </label>
              <input
                id="finder-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className={field}
              />
              <label htmlFor="finder-message" className="mt-4 mb-1.5 block text-sm font-medium">
                Anything we should know? <span className="font-normal text-subtle">(optional)</span>
              </label>
              <textarea
                id="finder-message"
                name="message"
                rows={2}
                placeholder="e.g. We need a CRM for 8 salespeople"
                className={cn(field, "h-auto resize-none py-2.5")}
              />
              {error && (
                <p role="alert" className="mt-4 rounded-sm border border-foreground/40 px-3 py-2 text-[13px]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className={buttonVariants({ variant: "audit", size: "lg", className: "mt-5 w-full" })}
              >
                {submitting ? "Sending…" : "Book my free call"}
                {!submitting && <ArrowRight aria-hidden="true" />}
              </button>
              <p className="mt-3 text-center text-[12px] text-subtle">No cost, no obligation, no spam.</p>
            </form>
          </div>
        )}
      </div>
    </dialog>
    </>
  );
}

function ServiceEnquiryPopup({ enquiry, onDismiss }: { enquiry: ServiceEnquiry; onDismiss: () => void }) {
  const submitLead = useLeadIntake("service-popup");
  const router = useRouter();
  const pathname = usePathname();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const isHere = useRef(true);
  useEffect(() => {
    isHere.current = true;
    return () => { isHere.current = false; };
  }, [pathname]);

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(false);
    const data = new FormData(event.currentTarget);
    const source = `service-page-popup-${enquiry.path.slice("/services/".length).replaceAll("/", "-")}`;
    data.set("_subject", "Service page enquiry | Aethyl");
    const selectedService = String(data.get("needs") || enquiry.name);
    data.set("needs", selectedService);
    data.set("source", source);
    data.set("page", enquiry.path);
    try {
      const { duplicate } = await submitLead(data);
      if (!duplicate) trackLead({ form_source: source, form_name: "service-page-popup", service: selectedService });
      if (isHere.current) {
        onDismiss();
        router.push("/thank-you");
      }
    } catch {
      trackLeadError(source, "send failed");
      if (isHere.current) {
        setError(true);
        setSubmitting(false);
      }
    }
  }

  return (
    <aside
      aria-labelledby="service-enquiry-title"
      className="theme-dark fixed inset-x-4 bottom-[132px] z-50 max-h-[calc(100svh-156px)] overflow-auto rounded-2xl border border-white/20 bg-ink p-4 text-white shadow-xl sm:p-5 md:right-auto md:bottom-[88px] md:left-6 md:w-80 xl:left-16"
      onKeyDown={(event) => { if (event.key === "Escape" && !submitting) onDismiss(); }}
    >
      <p className="pr-10 text-xs font-semibold text-lime">{enquiry.name}</p>
      <button
        type="button"
        aria-label="Dismiss service enquiry"
        className="absolute right-1 top-1 inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-lime disabled:opacity-50"
        onClick={onDismiss}
        disabled={submitting}
      >
        <X className="size-5" aria-hidden="true" />
      </button>
      <h2 id="service-enquiry-title" className="mt-1 pr-10 text-lg font-semibold leading-snug">Ask about this service</h2>
      <form onSubmit={submitEnquiry} className="mt-3 space-y-2" aria-busy={submitting}>
        {CUSTOM_LEAD_INTAKE && <input name="company_website" type="text" autoComplete="off" tabIndex={-1} hidden />}
        <div>
          <label htmlFor="service-enquiry-name" className="mb-1 block text-sm font-medium">Name</label>
          <input id="service-enquiry-name" name="name" required autoComplete="name" maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="service-enquiry-email" className="mb-1 block text-sm font-medium">Work email</label>
          <input id="service-enquiry-email" name="email" type="email" required autoComplete="email" maxLength={254} className={field} />
        </div>
        <div>
          <label htmlFor="service-enquiry-need" className="mb-1 block text-sm font-medium">Service</label>
          <select id="service-enquiry-need" name="needs" defaultValue={enquiry.name} className={cn(field, "[color-scheme:dark]")}>
            <option value={enquiry.name}>{enquiry.name}</option>
            <RecentServiceOptions exclude={enquiry.name} />
          </select>
        </div>
        {error && <p role="alert" className="text-sm text-white">Couldn’t send. Try again or email <a href={`mailto:${CONTACT.email}`} className="underline">{CONTACT.email}</a>.</p>}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-lime px-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60"
        >
          {submitting ? "Sending…" : "Send enquiry"} {!submitting && <ArrowRight className="size-4" aria-hidden="true" />}
        </button>
        <p className="text-xs leading-tight text-white/75">We’ll use your details to reply. <Link href="/privacy" className="underline">Privacy policy</Link></p>
      </form>
    </aside>
  );
}
