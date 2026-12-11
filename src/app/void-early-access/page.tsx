import type { Metadata } from "next";
import VoidEarlyAccessForm from "@/components/VoidEarlyAccessForm";

// Unlisted: not linked from the menus or the sitemap, and noindex, so it can be
// shared directly without putting products on the main site.
export const metadata: Metadata = {
  title: "Void AI — Request Early Access",
  description:
    "Request early access to Void AI, the AI agent platform from Aethyl Global that automates scheduling, support, data entry and operations.",
  alternates: { canonical: "/void-early-access" },
  robots: { index: false, follow: true },
  openGraph: {
    url: "/void-early-access",
    title: "Void AI — Request Early Access | Aethyl Global",
    description: "AI agents that handle scheduling, support, data entry and ops, with every action logged.",
  },
};

const points = [
  { title: "Agents, not chatbots", text: "Void AI agents run multi-step workflows across your tools: CRM, calendar, inbox and spreadsheets." },
  { title: "You stay in control", text: "Every action is logged. Add approval steps wherever you want a person to decide, and pause any agent at any time." },
  { title: "Set up with you", text: "Early access teams get hands-on onboarding from our engineers to get the first workflow live." },
];

export default function VoidEarlyAccess() {
  return (
    <section className="satin-light py-14 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Void AI · Early access</p>
          <h1 className="font-display mt-4 text-[32px] leading-[1.1] text-balance sm:text-[52px]">
            Hand the busywork to <em>AI agents.</em>
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted-foreground sm:text-lg">
            Void AI is the agent platform built by Aethyl Global. It handles scheduling, customer routing, data entry and
            follow-ups across your systems, so your team can focus on the work that needs them.
          </p>
          <ul className="mt-10 grid gap-6">
            {points.map((pt) => (
              <li key={pt.title} className="border-l-2 border-lime pl-4">
                <h2 className="text-[16px] font-semibold">{pt.title}</h2>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{pt.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <VoidEarlyAccessForm />
        </div>
      </div>
    </section>
  );
}
