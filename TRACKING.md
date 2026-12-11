# Tracking and analytics

Google Tag Manager, GA4 events and Consent Mode v2 are wired into this site.

## Turn it on

Add to `.env.local` and to the hosting provider's environment variables (e.g. Vercel → Settings → Environment Variables):

```
NEXT_PUBLIC_GTM_ID=GTM-NBBK7PN3  # already the default in code
# optional override; Bing code 5E53D67D250E5CE5FD58CC1D3DED0278 is the default in layout.tsx
NEXT_PUBLIC_BING_VERIFICATION=
```

The container GTM-NBBK7PN3 (account "Aethyl Global", aethylglobal@gmail.com) is built in as the default.

## Where things live

| File | What it does |
|---|---|
| `src/components/analytics/GoogleTagManager.tsx` | GTM loader + Consent Mode v2 defaults (denied in EEA/UK/CH, granted elsewhere) |
| `src/components/analytics/ConsentBanner.tsx` | Accept / Reject banner, stores choice in localStorage `aethyl_consent` |
| `src/components/analytics/RouteChangeTracker.tsx` | `page_view_spa` on every load and client-side navigation |
| `src/components/analytics/AutoEventTracking.tsx` | `contact_click`, `cta_click`, `outbound_click`, `form_submit_attempt` site-wide |
| `src/lib/analytics.ts` | `track()`, `trackLead()`, `trackLeadError()` |
| `src/app/manifest.ts` | Web app manifest |
| `gtm/aethyl-gtm-container.json` | Import into GTM (Admin → Import Container → Merge) |

`trackLead()` fires `generate_lead` after a successful send in: EnquiryForm, HeroLeadForm, ContactForm, ServiceFinderDialog, EmailWidget. Never pass name, email or message text.

## GTM / GA4 setup

1. Create a GA4 property (web stream https://www.aethyl.com) and a GTM web container.
2. Import `gtm/aethyl-gtm-container.json` (Merge), set the **GA4 Measurement ID** variable to your `G-…` ID.
3. Preview with Tag Assistant, submit a test form, confirm `generate_lead`, then Publish.
4. GA4 → Admin → Events: mark `generate_lead` as a Key event.
5. GA4 → Data streams → Enhanced measurement: turn OFF "page changes based on browser history events" and "form interactions" (handled in code).
6. GA4 → Product links: link Search Console.
7. Optional: Microsoft Clarity — set **Clarity Project ID** variable and unpause the tag.

## Also set up (11 Dec 2026)

| Tool | Status |
|---|---|
| GA4 key event | `generate_lead` marked as a key event |
| Search Console | linked to GA4 (www.aethyl.com URL-prefix property); sitemap read 11 Dec, 192 pages |
| Bing Webmaster Tools | verified (BingSiteAuth.xml + msvalidate.01 meta); sitemap read 10 Dec, 192 URLs |
| IndexNow | key file `public/1d1480fdddee4f16ef65eeeadff81337.txt`; after a deploy with new or changed pages run `npm run indexnow` |
| Microsoft Clarity | project `zr663s3qyf` (aethylglobal@gmail.com), loaded by GTM version 3, only after analytics consent |
| Privacy | `/privacy` page with a Cookie settings button; linked from the consent banner and footer |
