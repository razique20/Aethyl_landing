import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogs, getBlogBySlug } from "@/data/blogs";
import { elvFiberTag } from "@/data/blogs-elv-fiber";
import { BlogRow } from "@/components/BlogTeaser";
import { Badge, buttonVariants } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { AUDIT_CTA, SITE_NAME, SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};
  const path = `/blog/${slug}`;

  return {
    title: blog.seoTitle ? { absolute: blog.seoTitle } : blog.title,
    description: blog.excerpt,
    alternates: { canonical: path },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url: path,
      type: "article",
      publishedTime: blog.date,
      authors: [blog.author],
      ...(blog.tag === elvFiberTag ? { images: [blog.image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      ...(blog.tag === elvFiberTag ? { images: [blog.image] } : {}),
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const url = `${SITE_URL}/blog/${slug}`;
  const displayDate = new Date(blog.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const related = [
    ...blogs.filter((b) => b.slug !== slug && b.tag === blog.tag),
    ...blogs.filter((b) => b.slug !== slug && b.tag !== blog.tag),
  ].slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    datePublished: blog.date,
    dateModified: blog.date,
    mainEntityOfPage: url,
    image: `${SITE_URL}${blog.image}`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: blog.title, item: url },
    ],
  };

  return (
    <>
      <article className="container-page max-w-3xl pb-20 pt-10 sm:pt-14">
        <Link href="/blog" className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-3 mb-10" })}>
          <ArrowLeft aria-hidden="true" />
          All articles
        </Link>

        <header className="mb-10">
          <Badge>{blog.tag}</Badge>
          <h1 className="font-display mt-5 text-[28px] leading-[1.12] text-balance sm:text-[48px]">
            {blog.title}
          </h1>
          <p className="mt-5 text-sm text-subtle">
            <time dateTime={blog.date}>{displayDate}</time> · {blog.readTime} · {blog.author}
          </p>
        </header>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={blog.image}
          alt={`Illustration for the article: ${blog.title}`}
          width={1200}
          height={630}
          className="mb-12 h-auto w-full rounded-2xl"
        />

        <div className="prose-article">
          {blog.content.map((block, i) =>
            block.type === "heading" ? <h2 key={i}>{block.text}</h2> : <p key={i}>{withLinks(block.text)}</p>
          )}
        </div>

        {blog.sources && blog.sources.length > 0 && (
          <section aria-labelledby="article-sources" className="mx-auto mt-10 max-w-2xl border-t pt-6">
            <h2 id="article-sources" className="font-display text-xl">Sources and further reading</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              {blog.sources.map((source) => (
                <li key={source.url}><a href={source.url} className="text-foreground underline underline-offset-4 hover:text-mark">{source.label}</a></li>
              ))}
            </ul>
          </section>
        )}

        {blog.tag === elvFiberTag ? (
          <aside className="theme-dark satin-dark mt-16 overflow-hidden rounded-2xl p-6 sm:p-10">
            <h2 className="font-display text-[26px] sm:text-[30px]">Discuss your <em>ELV or fiber project.</em></h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Aethyl can discuss an introduction to a trusted partner. The provider confirms the project requirements, quote and scope with you.</p>
            <Link href="/elv-and-fiber-services" className={buttonVariants({ variant: "audit", className: "mt-6" })}>See ELV and fiber services <ArrowRight aria-hidden="true" /></Link>
          </aside>
        ) : blog.tag === "UAE Business" ? (
          <aside className="theme-dark satin-dark mt-16 overflow-hidden rounded-2xl p-6 sm:p-10">
            <h2 className="font-display text-[26px] sm:text-[30px]">Ask for a <em>partner introduction.</em></h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">See which services Aethyl helps you access through trusted partners. An introduction is not a regulatory approval or professional advice from Aethyl.</p>
            <Link href="/uae-business-services" className={buttonVariants({ variant: "audit", className: "mt-6" })}>See UAE business services <ArrowRight aria-hidden="true" /></Link>
          </aside>
        ) : (
        <aside className="theme-dark satin-dark mt-16 overflow-hidden rounded-2xl p-6 sm:p-10">
          <h2 className="font-display text-[26px] sm:text-[30px]">Planning something <em>similar?</em></h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            Book a free 30-minute call with our team. We&apos;ll look at how you work
            today and tell you what&apos;s worth doing first.
          </p>
          <Link href={`${AUDIT_CTA.href}?from=blog-${blog.slug}`} className={buttonVariants({ variant: "audit", className: "mt-6" })}>
            {AUDIT_CTA.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </aside>
        )}
      </article>

      {related.length > 0 && (
        <section className="pb-20">
          <div className="container-page max-w-3xl">
            <h2 className="font-display text-[26px] sm:text-[32px]">Related <em>articles</em></h2>
            <ul className="mt-4 divide-y border-y">
              {related.map((b) => (
                <li key={b.slug}>
                  <BlogRow blog={b} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
    </>
  );
}

/** Renders inline [text](/internal-path) links in a paragraph as <Link>s. */
function withLinks(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(
      <Link key={i} href={m[2]} className="text-foreground underline underline-offset-4 hover:text-mark">
        {m[1]}
      </Link>
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
