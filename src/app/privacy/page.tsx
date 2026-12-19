import type { Metadata } from "next";
import { CONTACT, SITE_NAME } from "@/lib/site";
import { CUSTOM_LEAD_INTAKE } from "@/lib/lead-intake-config";
import { CookieSettingsButton } from "@/components/analytics/ConsentBanner";

// Review with your legal adviser before relying on it. Keep it in step with the
// tools actually loaded through Google Tag Manager (GTM-NBBK7PN3).
export const metadata: Metadata = {
  title: "Privacy and Cookie Policy",
  description:
    "How Aethyl Global collects and uses personal data on aethyl.com, which cookies and analytics tools we use, and how to change your choice.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy and Cookie Policy | Aethyl Global" },
};

const publishedDate = process.env.NEXT_PUBLIC_AETHYL_LEAD_PRIVACY_DATE?.trim();
const UPDATED = CUSTOM_LEAD_INTAKE ? publishedDate : "11 December 2026";

const h2 = "font-display mt-12 text-[22px] leading-tight sm:text-[26px]";
const p = "mt-4 text-[16px] leading-relaxed text-muted-foreground";
const li = "mt-2 text-[16px] leading-relaxed text-muted-foreground";

export default function Privacy() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-page max-w-3xl">
        <h1 className="font-display text-[32px] leading-[1.1] sm:text-[48px]">Privacy and Cookie Policy</h1>
        {UPDATED && <p className="mt-4 text-[14px] text-subtle">Last updated {UPDATED}</p>}

        <p className={p}>
          This policy explains how {SITE_NAME} (&ldquo;we&rdquo;) handles personal data when you visit www.aethyl.com
          or contact us. Questions or requests: <a className="text-foreground underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>

        <h2 className={h2}>What we collect</h2>
        <ul className="mt-4 list-disc pl-5">
          <li className={li}><strong>What you send us.</strong> When you use a form or email us: your name, email, company and message, plus the services and budget you pick. {CUSTOM_LEAD_INTAKE ? "We store website form submissions in our private enquiry system. Some forms can still be submitted through Formspree when JavaScript is off." : "Forms are delivered to our inbox by Formspree."}</li>
          {CUSTOM_LEAD_INTAKE && <li className={li}><strong>Where a form was submitted.</strong> We save the website page and any campaign tags (such as UTM source, medium or campaign) present on that page when you submit. We do not save unrelated URL parameters or fragments. This information is kept with the enquiry so we can see which pages and campaigns led to it.</li>}
          <li className={li}><strong>How the site is used.</strong> Pages viewed, buttons and links clicked, scroll depth, approximate location (country/city), device and browser, and where you came from. This is collected with cookies, only as described below.</li>
        </ul>

        <h2 className={h2}>Why we use it</h2>
        <ul className="mt-4 list-disc pl-5">
          <li className={li}>To reply to your enquiry and provide the services you ask about (taking steps at your request before a contract).</li>
          <li className={li}>To understand which pages and services interest visitors and to improve the site (your consent, where the law requires it; otherwise our legitimate interest).</li>
        </ul>
        <p className={p}>We do not sell personal data, and we never send your name, email or message to analytics tools.</p>

        <h2 className={h2}>Cookies and analytics tools</h2>
        <ul className="mt-4 list-disc pl-5">
          <li className={li}><strong>Google Tag Manager</strong> loads the tools below. It sets no cookies of its own.</li>
          <li className={li}><strong>Google Analytics 4</strong> (Google) measures visits and enquiries. Cookies: <code>_ga</code>, <code>_ga_*</code>, kept for up to 2 years.</li>
          <li className={li}><strong>Microsoft Clarity</strong> (Microsoft) shows anonymised heatmaps and session replays so we can fix confusing pages. Form fields are masked. Cookies: <code>_clck</code>, <code>_clsk</code>, <code>CLID</code>, kept for up to 1 year.</li>
          <li className={li}><strong>Your choice</strong> is stored in your browser as <code>aethyl_consent</code>.</li>
        </ul>
        <p className={p}>
          Visitors in the EEA, the UK and Switzerland see no analytics cookies until they press Accept. Everywhere else they are on
          by default, and you can turn them off at any time:
        </p>
        <div className="mt-5">
          <CookieSettingsButton />
        </div>

        <h2 className={h2}>Who receives data</h2>
        <p className={p}>
          Google (Analytics, Tag Manager), Microsoft (Clarity), {CUSTOM_LEAD_INTAKE ? "Cloudflare (hosting and storing website enquiries), Formspree (fallback form delivery)" : "Formspree (form delivery)"} and our email provider, acting on our
          behalf. Some of them process data outside your country, including in the United States, under their standard
          contractual safeguards. Accounting and tax work is delivered with trusted partners; we share enquiry details with them
          only when needed to answer you.
        </p>

        <h2 className={h2}>How long we keep it</h2>
        <p className={p}>
          {CUSTOM_LEAD_INTAKE ? <>
            We retain submissions in our website enquiry system for 180 days from receipt and remove expired records during a daily cleanup. Deleted records may remain in disaster-recovery backups for up to a further seven days. This cleanup does not remove Formspree entries (including legacy entries and fallback submissions), emails in our company mailbox or any separate business records we make to deal with enquiries.
          </> : "Enquiries: as long as needed to deal with them and for up to 3 years afterwards, unless you become a client."} Analytics
          data: 14 months in Google Analytics, up to 13 months in Clarity.
        </p>

        <h2 className={h2}>Your rights</h2>
        <p className={p}>
          Depending on where you live (for example under the EU/UK GDPR or the UAE Personal Data Protection Law), you can ask to
          access, correct, delete or export your data, object to or restrict its use, and withdraw consent. Email{" "}
          <a className="text-foreground underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> and we will reply
          within 30 days. You can also complain to your local data protection authority.
        </p>

        <h2 className={h2}>Changes</h2>
        <p className={p}>We will update this page when the tools or uses change, and change the date at the top.</p>
      </div>
    </section>
  );
}
