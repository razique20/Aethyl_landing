"use client";

import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
  getResponse: (id: string) => string | undefined;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SCRIPT_SRC;
      s.async = true;
      s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile missing")));
      s.onerror = () => {
        scriptPromise = null;
        s.remove();
        reject(new Error("turnstile failed to load"));
      };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

/**
 * Cloudflare Turnstile check. Place it inside a <form>: it adds a hidden
 * "cf-turnstile-response" field that /api/lead verifies. Most visitors never
 * see it; it only appears when Cloudflare wants an interaction.
 */
export default function Turnstile({ theme = "light", className }: { theme?: "light" | "dark"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!SITE_KEY || !el) return;
    let id: string | undefined;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled) return;
        id = ts.render(el, {
          sitekey: SITE_KEY,
          theme,
          size: "flexible",
          appearance: "interaction-only",
        });
        el.dataset.turnstileId = id;
      })
      .catch(() => {
        /* the server rejects the submission; the form shows its error */
      });
    return () => {
      cancelled = true;
      if (id) window.turnstile?.remove(id);
      delete el.dataset.turnstileId;
    };
  }, [theme]);

  return <div ref={ref} data-turnstile="" className={className} />;
}
