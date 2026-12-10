"use client";
// components/analytics/AutoEventTracking.tsx
// Site-wide click and form tracking without touching every component:
//   contact_click        mailto:, tel:, WhatsApp links      (contact_method, link_url, cta_location)
//   cta_click            any link to /contact               (cta_location from ?from=..., cta_text)
//   outbound_click       links to other domains             (link_url, link_domain)
//   form_submit_attempt  any <form> submit                  (form_source)
// The real lead conversion (generate_lead) is sent from each form's success handler with trackLead().
import { useEffect } from "react";
import { track } from "@/lib/analytics";

function textOf(el: Element) {
  return (el.textContent || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 80);
}

function sectionOf(el: Element) {
  const s = el.closest("section[id], [data-section], header, footer, nav");
  if (!s) return "body";
  return s.getAttribute("data-section") || s.id || s.tagName.toLowerCase();
}

export function AutoEventTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const cta_location = sectionOf(a);

      if (href.startsWith("mailto:")) {
        return track("contact_click", { contact_method: "email", link_url: href.split("?")[0], cta_location });
      }
      if (href.startsWith("tel:")) {
        return track("contact_click", { contact_method: "phone", link_url: href, cta_location });
      }
      if (/wa\.me|whatsapp\.com/i.test(href)) {
        return track("contact_click", { contact_method: "whatsapp", link_url: a.href.split("?")[0], cta_location });
      }

      let url: URL;
      try { url = new URL(a.href, window.location.href); } catch { return; }

      if (url.origin === window.location.origin) {
        if (url.pathname.replace(/\/$/, "") === "/contact") {
          track("cta_click", {
            cta_location: url.searchParams.get("from") || cta_location,
            cta_text: textOf(a),
            link_url: url.pathname + url.search,
          });
        }
        return;
      }
      if (/^https?:$/.test(url.protocol)) {
        track("outbound_click", { link_url: url.origin + url.pathname, link_domain: url.hostname, cta_location });
      }
    };

    const onSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement | null;
      if (!f || f.tagName !== "FORM") return;
      const get = (n: string) => (f.elements.namedItem(n) as HTMLInputElement | null)?.value;
      track("form_submit_attempt", {
        form_source: f.dataset.formSource || get("source") || f.id || f.getAttribute("name") || `page:${window.location.pathname}`,
        form_name: get("_subject")?.slice(0, 80),
      });
    };

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("submit", onSubmit, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("submit", onSubmit, { capture: true });
    };
  }, []);

  return null;
}
