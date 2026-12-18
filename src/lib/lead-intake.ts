import { useRef } from "react";

import { CLOUDFLARE_LEAD_ENDPOINT, CUSTOM_LEAD_INTAKE, FORMSPREE_LEAD_ENDPOINT } from "./lead-intake-config";

/** Native non-JS submissions remain on the established provider for now. */
export const NATIVE_LEAD_ENDPOINT = FORMSPREE_LEAD_ENDPOINT;
export { CUSTOM_LEAD_INTAKE };

type FormId = "contact" | "service-hero" | "home-enquiry" | "email-widget" | "service-finder" | "service-popup" | "void-early-access";

type Result = { duplicate: boolean };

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
    if (!data.has("page")) data.set("page", window.location.pathname);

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
