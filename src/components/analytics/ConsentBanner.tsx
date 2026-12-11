"use client";
// components/analytics/ConsentBanner.tsx
// Minimal cookie consent banner wired to Google Consent Mode v2.
// Style it with your own classes; the logic is what matters.
import { useSyncExternalStore } from "react";

const KEY = "aethyl_consent";

type Consent = {
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  analytics_storage: "granted" | "denied";
};

function save(c: Consent) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
  const w = window as unknown as { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };
  if (w.gtag) w.gtag("consent", "update", c);
  (w.dataLayer = w.dataLayer || []).push({ event: "consent_update", ...c });
  window.dispatchEvent(new Event(CHANGE));
}

const CHANGE = "aethyl-consent-change";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE, cb);
  };
}

// null = no choice stored yet (show the banner). Storage errors hide it.
function getSnapshot() {
  try { return localStorage.getItem(KEY); } catch { return "unavailable"; }
}

function getServerSnapshot() {
  return "server";
}

export function ConsentBanner() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (stored !== null) return null;

  const all = (v: "granted" | "denied"): Consent => ({
    ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v,
  });

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      style={{
        position: "fixed", insetInline: 16, bottom: 16, zIndex: 70, maxWidth: 520, marginInline: "auto",
        background: "#111", color: "#fff", padding: "16px 18px", borderRadius: 12,
        boxShadow: "0 10px 30px rgba(0,0,0,.25)", fontSize: 14, lineHeight: 1.5,
      }}
    >
      <p style={{ margin: 0 }}>
        We use cookies to understand how visitors use aethyl.com and to improve it.{" "}
        <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>Privacy policy</a>
      </p>
      <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
        <button
          onClick={() => save(all("denied"))}
          style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #555", background: "transparent", color: "#fff" }}
        >
          Reject
        </button>
        <button
          onClick={() => save(all("granted"))}
          style={{ padding: "8px 14px", borderRadius: 8, border: 0, background: "#fff", color: "#111", fontWeight: 600 }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}

/** Lets a visitor change their cookie choice: clears it and shows the banner again. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className ?? "rounded-sm border border-border px-4 py-2 text-[14px] font-medium hover:bg-muted"}
      onClick={() => {
        try { localStorage.removeItem(KEY); } catch {}
        window.dispatchEvent(new Event(CHANGE));
      }}
    >
      Cookie settings
    </button>
  );
}
