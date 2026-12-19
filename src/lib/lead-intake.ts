import { useRef } from "react";

import { CLOUDFLARE_LEAD_ENDPOINT, CUSTOM_LEAD_INTAKE, FORMSPREE_LEAD_ENDPOINT } from "./lead-intake-config";

/** Native non-JS submissions remain on the established provider for now. */
export const NATIVE_LEAD_ENDPOINT = FORMSPREE_LEAD_ENDPOINT;
export { CUSTOM_LEAD_INTAKE };

type FormId = "contact" | "service-hero" | "home-enquiry" | "email-widget" | "service-finder" | "service-popup" | "void-early-access";

type Result = { duplicate: boolean };

const ATTRIBUTION_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id",
  "utm_source_platform", "utm_creative_format", "utm_marketing_tactic",
] as const;
const MAX_ATTRIBUTION_LENGTH = 200;

/** Capture attribution from the current URL at submit time, including after SPA navigation. */
function addPageAttribution(data: FormData, href: string): void {
  const current = new URL(href);
  data.delete("page");
  if (current.pathname.length <= 300) data.set("page", current.pathname);
  data.delete("page_url");
  const submittedFrom = current.origin + current.pathname;
  if (current.pathname.length <= 350 && submittedFrom.length <= 1800) {
    data.set("page_url", submittedFrom);
  }
  for (const key of ATTRIBUTION_KEYS) {
    // Do not include unrelated query parameters, fragments, or incoming form overrides.
    data.delete(key);
    const value = current.searchParams.get(key)?.trim().slice(0, MAX_ATTRIBUTION_LENGTH);
    if (value) data.set(key, value);
  }
}

export function useLeadIntake(formId: FormId) {
  const pendingId = useRef<string | null>(null);

  return async (data: FormData): Promise<Result> => {
    if (!CUSTOM_LEAD_INTAKE) {
      data.delete("company_website");
      const response = await fetch(FORMSPREE_LEAD_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Enquiry not accepted");
      return { duplicate: false };
    }

    // An ambiguous failure can hide a durable write. Keep this ID for the next
    // attempt and do not silently submit the same visitor data to a second provider.
    pendingId.current ??= window.crypto.randomUUID();
    data.set("form_id", formId);
    data.set("submission_id", pendingId.current);
    if (!data.has("company_website")) data.set("company_website", "");
    addPageAttribution(data, window.location.href);

    const response = await fetch(CLOUDFLARE_LEAD_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (response.status !== 201 && response.status !== 200) throw new Error("Enquiry not accepted");
    const result: { ok?: unknown; id?: unknown; duplicate?: unknown } = await response.json();
    if (result?.ok !== true || typeof result.id !== "string" || !result.id) throw new Error("Unconfirmed enquiry response");
    if (response.status === 200 && result.duplicate !== true) throw new Error("Unconfirmed enquiry response");
    if (response.status === 201 && result.duplicate === true) throw new Error("Inconsistent enquiry response");
    pendingId.current = null;
    return { duplicate: response.status === 200 };
  };
}
