import type { Metadata } from "next";
import { blogs } from "@/data/blogs";
import { BlogCard } from "@/components/BlogTeaser";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Journal — Guides for Growing Businesses",
  description:
    "Practical guides from Aethyl Global for growing businesses: custom dashboards, CRM development, mobile app costs, websites and business automation.",
  alternates: { canonical: "/blog" },
  openGraph: {
    url: "/blog",
    title: "Blog | Aethyl Global",
    description:
      "Practical guides for growing businesses from the Aethyl Global team.",
  },
};

export default function BlogPage() {
  const posts = [...blogs].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={<>Notes for <em>growing businesses</em></>}
        intro="Practical guides on dashboards, CRM, mobile apps, websites, automation, accounting and tax."
      />
      <section className="satin-light py-12 sm:py-24">
        <div className="container-page">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((b, i) => (
              <li key={b.slug} data-reveal data-reveal-delay={(i % 3) * 80} className={i === 0 ? "sm:col-span-2" : undefined}>
                <BlogCard blog={b} large={i === 0} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
