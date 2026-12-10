/**
 * Markets with location pages (/services/[service]/[city]). Each carries
 * real local detail so pages are useful, not copies with a city swapped in.
 * Aethyl is a remote team: never claim an office or in-person presence.
 */
export interface Market {
  slug: string;
  city: string;
  country: string;
  /** Short region label used in copy. */
  region: string;
  timezone: string;
  currency: string;
  languages: string;
  /** Industries common in this market, used in copy and chips. */
  industries: string[];
  /** Payment methods buyers expect here (used on e-commerce pages). */
  payments: string;
  /** One sentence on doing business here, used in the intro. */
  note: string;
}

export const markets: Market[] = [
  {
    slug: "dubai",
    city: "Dubai",
    country: "UAE",
    region: "the UAE",
    timezone: "Gulf Standard Time (UTC+4)",
    currency: "AED",
    languages: "English and Arabic",
    industries: ["Real estate", "Retail and e-commerce", "Hospitality", "Logistics", "Professional services", "Healthcare"],
    payments: "cards, Apple Pay and buy-now-pay-later options such as Tabby and Tamara",
    note: "Dubai businesses move fast and compete hard for attention, often across mainland and free zone companies at once.",
  },
  {
    slug: "abu-dhabi",
    city: "Abu Dhabi",
    country: "UAE",
    region: "the UAE",
    timezone: "Gulf Standard Time (UTC+4)",
    currency: "AED",
    languages: "English and Arabic",
    industries: ["Energy services", "Government suppliers", "Healthcare", "Education", "Construction", "Hospitality"],
    payments: "cards, Apple Pay and buy-now-pay-later options such as Tabby and Tamara",
    note: "Abu Dhabi companies often work with larger organisations and need systems and reporting that stand up to scrutiny.",
  },
  {
    slug: "riyadh",
    city: "Riyadh",
    country: "Saudi Arabia",
    region: "Saudi Arabia",
    timezone: "Arabia Standard Time (UTC+3)",
    currency: "SAR",
    languages: "Arabic and English",
    industries: ["Retail", "Construction", "Healthcare", "Education", "Logistics", "Professional services"],
    payments: "mada cards, Apple Pay, STC Pay and buy-now-pay-later options",
    note: "Riyadh is one of the fastest-growing business markets in the region, and Arabic-first experiences matter to many buyers.",
  },
  {
    slug: "doha",
    city: "Doha",
    country: "Qatar",
    region: "Qatar",
    timezone: "Arabia Standard Time (UTC+3)",
    currency: "QAR",
    languages: "English and Arabic",
    industries: ["Hospitality", "Construction", "Trading", "Professional services", "Healthcare", "Education"],
    payments: "cards, Apple Pay and local bank payment options",
    note: "Doha businesses often serve international clients and expect polished, bilingual experiences.",
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    country: "India",
    region: "India",
    timezone: "India Standard Time (UTC+5:30)",
    currency: "INR",
    languages: "English and Hindi",
    industries: ["Financial services", "Retail and D2C brands", "Media", "Manufacturing", "Real estate", "Professional services"],
    payments: "UPI, cards, net banking and wallets",
    note: "Mumbai companies scale quickly and need systems that keep up with high volumes and lean teams.",
  },
  {
    slug: "london",
    city: "London",
    country: "UK",
    region: "the UK",
    timezone: "UK time (GMT/BST)",
    currency: "GBP",
    languages: "English",
    industries: ["Professional services", "Financial services", "E-commerce", "Hospitality", "Property", "Creative agencies"],
    payments: "cards, Apple Pay, Google Pay and Klarna",
    note: "London businesses expect polished digital experiences and clear GDPR-aware handling of customer data.",
  },
  {
    slug: "new-york",
    city: "New York",
    country: "USA",
    region: "the US",
    timezone: "Eastern Time (ET)",
    currency: "USD",
    languages: "English",
    industries: ["Professional services", "Real estate", "E-commerce", "Healthcare", "Hospitality", "Financial services"],
    payments: "cards, Apple Pay, Google Pay, Shop Pay and Affirm",
    note: "New York businesses compete in one of the busiest markets in the world, where speed and clear positioning win.",
  },
  {
    slug: "chicago",
    city: "Chicago",
    country: "USA",
    region: "the US",
    timezone: "Central Time (CT)",
    currency: "USD",
    languages: "English",
    industries: ["Logistics and distribution", "Manufacturing", "Professional services", "Healthcare", "Food and beverage", "Real estate"],
    payments: "cards, Apple Pay, Google Pay, Shop Pay and Affirm",
    note: "Chicago is a hub for logistics, manufacturing and B2B services, where better systems quickly cut operating costs.",
  },
];

const UAE = ["dubai", "abu-dhabi"];

/**
 * Which markets each service has a location page for. Accounting and tax are
 * UAE-specific (VAT, corporate tax, WPS), so they only get UAE cities.
 */
export const serviceMarkets: Record<string, string[]> = {
  "website-development": markets.map((m) => m.slug),
  "ecommerce-development": markets.map((m) => m.slug),
  "custom-dashboards": markets.map((m) => m.slug),
  "crm-development": markets.map((m) => m.slug),
  "mobile-app-development": markets.map((m) => m.slug),
  "business-automation": markets.map((m) => m.slug),
  "social-media-management": markets.map((m) => m.slug),
  "seo-services": markets.map((m) => m.slug),
  "branding-and-design": markets.map((m) => m.slug),
  "lead-generation": markets.map((m) => m.slug),
  "bookkeeping-services": UAE,
  "financial-reporting": UAE,
  "payroll-support": UAE,
  "corporate-tax-uae": UAE,
  "vat-services-uae": UAE,
};

/** The search phrase each location page leads with, e.g. "SEO services in Chicago". */
export const localKeyword: Record<string, string> = {
  "website-development": "Website development company",
  "ecommerce-development": "E-commerce development",
  "custom-dashboards": "Custom dashboard development",
  "crm-development": "Custom CRM development",
  "mobile-app-development": "Mobile app development company",
  "business-automation": "Business automation and AI agents",
  "social-media-management": "Social media management",
  "seo-services": "SEO services",
  "branding-and-design": "Branding and design agency",
  "lead-generation": "Lead generation services",
  "bookkeeping-services": "Bookkeeping services",
  "financial-reporting": "Financial reporting services",
  "payroll-support": "Payroll services",
  "corporate-tax-uae": "Corporate tax services",
  "vat-services-uae": "VAT registration and filing",
};

export function getMarket(slug: string): Market | undefined {
  return markets.find((m) => m.slug === slug);
}

export function marketsFor(serviceSlug: string): Market[] {
  return (serviceMarkets[serviceSlug] ?? []).map((s) => getMarket(s)!).filter(Boolean);
}
