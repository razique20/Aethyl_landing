import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { BlogCard } from "@/components/BlogTeaser";
import AuditCTA from "@/components/AuditCTA";
import JsonLd from "@/components/JsonLd";
import { blogTopics, getBlogTopic, postsForTopic } from "@/data/blog-topics";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ topic: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogTopics.map((t) => ({ topic: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getBlogTopic((await params).topic);
  if (!topic) return {};
  const path = `/blog/topic/${topic.id}`;
  return {
    title: topic.metaTitle,
    description: topic.metaDescription,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${topic.metaTitle} | ${SITE_NAME}`, description: topic.metaDescription },
  };
}

export default async function BlogTopicPage({ params }: Props) {
  const topic = getBlogTopic((await params).topic);
  if (!topic) notFound();
  const posts = postsForTopic(topic);
  const others = blogTopics.filter((t) => t.id !== topic.id);
  const url = `${SITE_URL}/blog/topic/${topic.id}`;

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: topic.metaTitle,
    description: topic.metaDescription,
    url,
    hasPart: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}` })),
  };

  return (
    <>
      <PageHero
        crumbs={[{ name: "Journal", href: "/blog" }]}
        current={topic.label}
        eyebrow={`Journal · ${posts.length} articles`}
        title={
          <>
            {topic.label.split(" & ")[0]} <em>&amp; {topic.label.split(" & ")[1]}</em>
          </>
        }
        intro={topic.intro}
      />

      {/* Topic switcher */}
      <nav aria-label="Journal topics" className="border-y">
        <ul className="container-page flex gap-2 overflow-x-auto py-4">
          <li>
            <Link href="/blog" className="inline-flex whitespace-nowrap rounded-full border px-4 py-2 text-[14px] hover:border-foreground">
              All articles
            </Link>
          </li>
          {blogTopics.map((t) => (
            <li key={t.id}>
              <Link
                href={`/blog/topic/${t.id}`}
                aria-current={t.id === topic.id ? "page" : undefined}
                className={
                  t.id === topic.id
                    ? "inline-flex whitespace-nowrap rounded-full bg-foreground px-4 py-2 text-[14px] text-background"
                    : "inline-flex whitespace-nowrap rounded-full border px-4 py-2 text-[14px] hover:border-foreground"
                }
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="satin-light py-12 sm:py-20">
        <div className="container-page">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((b, i) => (
              <li key={b.slug} data-reveal data-reveal-delay={(i % 3) * 80} className={i === 0 && posts.length > 2 ? "sm:col-span-2" : undefined}>
                <BlogCard blog={b} large={i === 0 && posts.length > 2} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related services */}
      <section className="py-14 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-end">
          <h2 className="font-display text-[26px] leading-[1.15] sm:text-[34px]">
            Need help with <em>{topic.label.toLowerCase()}</em>?
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {topic.services.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group flex h-full items-center justify-between rounded-xl border bg-white px-5 py-5 transition-colors hover:border-foreground"
                >
                  <span className="text-[16px] font-semibold">{s.label}</span>
                  <ArrowUpRight className="size-4 text-subtle group-hover:text-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="container-page mt-10 border-t pt-8">
          <p className="text-[14px] text-muted-foreground">
            More topics:{" "}
            {others.map((t, i) => (
              <span key={t.id}>
                <Link href={`/blog/topic/${t.id}`} className="font-medium text-foreground hover:text-blue">
                  {t.label}
                </Link>
                {i < others.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      <AuditCTA from={`blog-topic-${topic.id}`} />
      <JsonLd data={[collectionJsonLd]} />
    </>
  );
}
