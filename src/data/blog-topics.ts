import { blogs, type Blog } from "./blogs";
import { elvFiberTag } from "./blogs-elv-fiber";

/** Journal topics: used for the Journal menu and /blog/topic/[topic] pages. */
export interface BlogTopic {
  id: string;
  label: string;
  blurb: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Service pages readers of this topic usually need next. */
  services: { label: string; href: string }[];
}

export const blogTopics: BlogTopic[] = [
  {
    id: "uae-business-and-setup",
    label: "UAE business & setup",
    blurb: "Workspace, company setup and partner introductions",
    tags: ["UAE Business"],
    metaTitle: "UAE Business Setup, Workspace & Partner Introduction Guides",
    metaDescription: "Practical checklists for comparing UAE workspace and setup options, preparing for a Golden Visa discussion and checking investment provider permissions.",
    intro: "What to check and what to ask before choosing UAE business space, exploring company setup or requesting a partner introduction.",
    services: [
      { label: "UAE business services", href: "/uae-business-services" },
      { label: "Expansion partnerships", href: "/expansion-partnerships" },
    ],
  },
  {
    id: "elv-and-fiber",
    label: "ELV & fiber",
    blurb: "CCTV, access control and fiber links",
    tags: [elvFiberTag],
    metaTitle: "ELV & Fiber Guides: CCTV, Access Control, Splicing & OTDR",
    metaDescription: "Buyer checklists for CCTV, access control, fiber splicing, OTDR testing and office fit-out handover for UAE businesses.",
    intro: "Buyer guides for planning CCTV and access control, scoping fiber splicing and OTDR testing, and checking the handover before signing off.",
    services: [{ label: "ELV & fiber services", href: "/elv-and-fiber-services" }],
  },
  {
    id: "websites-and-apps",
    label: "Websites & apps",
    blurb: "Building, launching and scaling software",
    tags: ["Web Development", "Mobile Apps", "SaaS", "DevOps"],
    metaTitle: "Website & App Development Guides for Growing Businesses",
    metaDescription: "Practical guides on custom websites, headless CMS, mobile app costs, React Native vs Flutter, SaaS launches and CI/CD for startups.",
    intro: "Plain-English guides to planning, building and launching websites, mobile apps and SaaS products, from choosing a stack to estimating cost.",
    services: [
      { label: "Website development", href: "/services/website-development" },
      { label: "Mobile apps", href: "/services/mobile-app-development" },
      { label: "E-commerce", href: "/services/ecommerce-development" },
    ],
  },
  {
    id: "crm-data-and-ai",
    label: "CRM, data & AI",
    blurb: "Systems that run the business",
    tags: ["CRM", "Dashboards", "Automation"],
    metaTitle: "CRM, Dashboards & AI Automation Guides for SMEs",
    metaDescription: "Guides on custom CRMs, WhatsApp CRM integration, moving off Excel to dashboards, and practical AI automation for small businesses.",
    intro: "How growing businesses replace spreadsheets and manual admin with CRMs, live dashboards and AI automation that their teams actually use.",
    services: [
      { label: "CRM systems", href: "/services/crm-development" },
      { label: "Custom dashboards", href: "/services/custom-dashboards" },
      { label: "AI automation", href: "/services/business-automation" },
    ],
  },
  {
    id: "marketing-and-growth",
    label: "Marketing & growth",
    blurb: "Leads, visibility and team growth",
    tags: ["Marketing", "Growth"],
    metaTitle: "Marketing & Lead Generation Guides for B2B Businesses",
    metaDescription: "Guides on B2B social media in the GCC, fixing websites that do not generate leads, and building a steady flow of enquiries.",
    intro: "Practical marketing advice for businesses that want more qualified enquiries: social media, websites that convert and lead generation that lasts.",
    services: [
      { label: "Social media management", href: "/services/social-media-management" },
      { label: "SEO", href: "/services/seo-services" },
      { label: "Lead generation", href: "/services/lead-generation" },
    ],
  },
  {
    id: "accounting-and-tax",
    label: "Accounting & tax",
    blurb: "UAE tax and finance basics",
    tags: ["Accounting & Tax", "Tax"],
    metaTitle: "UAE Corporate Tax, VAT & Accounting Guides for SMEs",
    metaDescription: "Clear guides to UAE corporate tax for small businesses and what to outsource first in accounting and tax.",
    intro: "Clear, practical guides to UAE corporate tax, VAT and outsourced accounting for small and growing businesses.",
    services: [
      { label: "Bookkeeping", href: "/services/bookkeeping-services" },
      { label: "Corporate tax", href: "/services/corporate-tax-uae" },
      { label: "VAT", href: "/services/vat-services-uae" },
    ],
  },
];

export function getBlogTopic(id: string): BlogTopic | undefined {
  return blogTopics.find((t) => t.id === id);
}

export function postsForTopic(topic: BlogTopic): Blog[] {
  return blogs.filter((b) => topic.tags.includes(b.tag)).sort((a, b) => b.date.localeCompare(a.date));
}
