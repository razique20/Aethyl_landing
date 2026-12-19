import type { MetadataRoute } from "next";
import { blogs } from "@/data/blogs";
import { roles } from "@/data/careers";
import { allServices } from "@/data/services";
import { serviceMarkets } from "@/data/markets";
import { specialisms } from "@/data/specialisms";
import { blogTopics } from "@/data/blog-topics";
import { SITE_URL } from "@/lib/site";

// Bump when page content meaningfully changes.
const SITE_UPDATED = new Date("2026-12-10");
const CATALOGUE_AND_JOURNAL_UPDATED = new Date("2026-12-19T18:55:00+04:00");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/christmas`, lastModified: new Date("2026-12-19T00:00:00+04:00"), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/services`, lastModified: CATALOGUE_AND_JOURNAL_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/elv-and-fiber-services`, lastModified: CATALOGUE_AND_JOURNAL_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/uae-business-services`, lastModified: new Date("2026-12-19T13:00:00+04:00"), changeFrequency: "monthly", priority: 0.7 },
    ...allServices.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...specialisms.map((s) => ({
      url: `${SITE_URL}/services/${s.parent}/${s.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...Object.entries(serviceMarkets).flatMap(([slug, cities]) =>
      cities.map((city) => ({
        url: `${SITE_URL}/services/${slug}/${city}`,
        lastModified: SITE_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }))
    ),
    { url: `${SITE_URL}/about`, lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/expansion-partnerships`, lastModified: new Date("2026-12-19T12:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/process`, lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.6 },
    ...blogTopics.map((t) => ({
      url: `${SITE_URL}/blog/topic/${t.id}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/contact`, lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date("2026-12-11"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/careers`, lastModified: new Date("2026-11-23"), changeFrequency: "weekly", priority: 0.6 },
    ...roles.map((r) => ({
      url: `${SITE_URL}/careers/${r.slug}`,
      lastModified: new Date("2026-11-23"),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    { url: `${SITE_URL}/blog`, lastModified: CATALOGUE_AND_JOURNAL_UPDATED, changeFrequency: "weekly", priority: 0.7 },
    ...blogs.map((b) => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: new Date(b.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
    }
