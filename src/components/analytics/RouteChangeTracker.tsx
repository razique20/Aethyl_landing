"use client";
// components/analytics/RouteChangeTracker.tsx
// Sends one page view per route (first load + every client-side navigation).
// In GTM the Google Tag has send_page_view=false, and the "GA4 - page_view" tag fires on this event,
// so page views are never double counted.
import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { track } from "@/lib/analytics";

function Tracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const last = useRef<string | null>(null);

  useEffect(() => {
    const qs = searchParams?.toString();
    const path = qs ? `${pathname}?${qs}` : pathname;
    if (last.current === path) return;
    last.current = path;
    // Small delay so document.title reflects the new route's metadata.
    const t = window.setTimeout(() => {
      track("page_view_spa", {
        page_path: path,
        page_location: window.location.href,
        page_title: document.title,
        page_referrer: document.referrer,
      });
    }, 50);
    return () => window.clearTimeout(t);
  }, [pathname, searchParams]);

  return null;
}

// useSearchParams needs a Suspense boundary in the App Router.
export function RouteChangeTracker() {
  return (
    <Suspense fallback={null}>
      <Tracker />
    </Suspense>
  );
}
