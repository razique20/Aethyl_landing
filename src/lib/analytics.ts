// lib/analytics.ts
// Small, typed helper for pushing events into the GTM dataLayer.
// Never send personal data (name, email, phone, message text) to analytics.

type DataLayerEvent = { event: string } & Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[] | unknown[];
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  (window.dataLayer as unknown[]).push({ event, ...params });
}

export type LeadParams = {
  /** e.g. "home-enquiry-form", "email-widget:/", "service-finder", "contact-page" */
  form_source: string;
  form_name?: string;
  /** budget bucket the visitor selected, if any */
  budget?: string;
  /** service(s) the visitor selected, if any */
  service?: string;
  /** optional lead value for GA4 / Ads bidding */
  value?: number;
  currency?: string;
};

/** Call ONLY after the form has been successfully sent (2xx response). */
export function trackLead(p: LeadParams) {
  track("generate_lead", {
    currency: "USD",
    value: 0,
    ...p,
  });
}

/** Call if the form failed to send, to spot broken forms in GA4. */
export function trackLeadError(form_source: string, error_message: string) {
  track("form_error", { form_source, error_message: error_message.slice(0, 100) });
}
