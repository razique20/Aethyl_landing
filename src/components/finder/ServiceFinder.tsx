import { allServices } from "@/data/services";
import { recentServiceGroups } from "@/components/RecentServiceChoices";
import ServiceFinderDialog, { type FinderOption } from "./ServiceFinderDialog";

/**
 * Builds the finder's options on the server (so the full service copy isn't
 * shipped to the browser) and hands them to the client dialog.
 */
const formNeed: Record<string, string> = {
  "custom-dashboards": "Custom dashboard",
  "crm-development": "CRM",
  "mobile-app-development": "Mobile app",
  "business-automation": "Automation / AI agents",
  marketing: "Marketing",
  accounting: "Accounting",
  tax: "Tax (UAE)",
};

const labels: Record<string, string> = {
  "custom-dashboards": "Dashboards & reporting",
  "crm-development": "A CRM system",
  "mobile-app-development": "A mobile app",
  "business-automation": "Automation & AI",
  marketing: "Marketing & social media",
  accounting: "Bookkeeping & accounting",
  tax: "UAE corporate tax & VAT",
};

export default function ServiceFinder() {
  const fromServices: FinderOption[] = allServices.filter((s) => s.slug in labels).map((s) => ({
    id: s.slug,
    label: labels[s.slug] ?? s.name,
    name: s.name,
    icon: s.icon,
    need: formNeed[s.slug] ?? "Not sure yet",
    href: `/services/${s.slug}`,
    summary: s.summary,
    highlights: s.highlights.slice(0, 3),
    partnerNote: s.partnerNote,
  }));

  const options: FinderOption[] = [
    ...fromServices.slice(0, 4),
    {
      id: "website",
      label: "A website or web app",
      name: "Websites & web apps",
      icon: "website",
      need: "Website or web app",
      href: "/services/website-development",
      summary: "Business websites and web apps built around how your team works, and supported after launch.",
      highlights: ["Built around how your business works", "Connected to the tools you already use", "Supported after launch"],
    },
    ...fromServices.slice(4),
    ...recentServiceGroups.flatMap(({ href, title, options }) => options.map(({ id, label, summary }) => ({
      id, label, name: title, icon: "website", need: label, href: `${href}#${id}`, summary,
      highlights: [],
      partnerNote: "Introductions through trusted partners.",
      group: title,
    }))),
    {
      id: "unsure",
      label: "Not sure yet",
      name: "A free 30-minute call",
      icon: "unsure",
      need: "Not sure yet",
      href: "/services",
      summary:
        "Tell us how your business runs and where it gets stuck. We'll tell you what to tackle first, with a rough scope and budget.",
      highlights: ["Software, marketing, accounting and tax in one call", "A clear recommendation either way", "Free, with no obligation"],
    },
  ];

  return <ServiceFinderDialog options={options} />;
}
