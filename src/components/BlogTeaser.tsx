import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { blogs, type Blog } from "@/data/blogs";
import { SectionHeading, cn } from "./ui";

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** A single row in a shadcn-style list of posts. */
export function BlogRow({ blog, headingLevel = "h3" }: { blog: Blog; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group grid gap-2 py-8 sm:grid-cols-[150px_1fr_auto] sm:items-baseline sm:gap-10"
    >
      <time dateTime={blog.date} className="text-sm text-subtle">
        {formatDate(blog.date)}
      </time>
      <div>
        <Heading className="font-display text-[22px] leading-[1.15] text-balance transition-colors group-hover:text-muted-foreground sm:text-[26px]">
          {blog.title}
        </Heading>
        <p className="mt-3 max-w-2xl line-clamp-2 text-[15px] leading-relaxed text-muted-foreground">{blog.excerpt}</p>
      </div>
      <span className="hidden text-sm text-subtle sm:block">{blog.readTime}</span>
    </Link>
  );
}

/**
 * Image tile with the title laid over the cover, after the reference's
 * insights mosaic. `large` makes the tile taller for the lead story.
 */
export function BlogCard({
  blog,
  large = false,
  headingLevel = "h3",
}: {
  blog: Blog;
  large?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className={cn(
        "group relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-ink text-white",
        large ? "min-h-[380px] sm:min-h-[460px]" : "min-h-[300px]"
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={blog.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink from-25% via-ink/85 to-ink/35" aria-hidden="true" />
      <span className="absolute left-5 top-5 rounded-sm bg-lime px-2.5 py-1 text-[12px] font-semibold text-ink">{blog.tag}</span>
      <span className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-sm border border-white/30 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
      <div className="relative p-6 sm:p-7">
        <Heading className={cn("font-display leading-[1.15] text-balance", large ? "text-[26px] sm:text-[34px]" : "text-[21px] sm:text-[23px]")}>
          {blog.title}
        </Heading>
        {large && <p className="mt-3 max-w-xl line-clamp-2 text-[15px] leading-relaxed text-white/70">{blog.excerpt}</p>}
        <p className="mt-4 text-[13px] text-white/60">
          <time dateTime={blog.date}>{formatDate(blog.date)}</time> · {blog.readTime}
        </p>
      </div>
    </Link>
  );
}

export default function BlogTeaser({
  title = "Notes for growing businesses",
  slugs,
  index,
}: {
  title?: React.ReactNode;
  slugs?: string[];
  index?: string;
}) {
  const posts = slugs
    ? slugs.map((s) => blogs.find((b) => b.slug === s)).filter((b): b is Blog => !!b)
    : [...blogs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="py-14 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading title={title} label="Journal" index={index} />
          <Link href="/blog" className="link-draw inline-flex items-center gap-2 self-start text-[15px] sm:self-auto">
            All articles <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-3 lg:grid-cols-[1.3fr_1fr] lg:grid-rows-2">
          {posts.map((b, i) => (
            <li key={b.slug} data-reveal data-reveal-delay={i * 80} className={i === 0 && posts.length > 1 ? "lg:row-span-2" : undefined}>
              <BlogCard blog={b} large={i === 0 && posts.length > 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
