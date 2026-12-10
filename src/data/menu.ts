import { allServices, pillars } from "./services";
import { blogTopics, postsForTopic } from "./blog-topics";
import { specialismsFor } from "./specialisms";

/**
 * The services navigation tree: Area › Service › Specialist service. Built on the server
 * and passed to the Navbar so the full service copy stays out of the client bundle.
 */
/** A specialist service shown at the menu's third level. */
export interface MenuItem {
  label: string;
  href: string;
  tagline: string;
}
export interface MenuService {
  label: string;
  href: string;
  items: MenuItem[];
}
export interface MenuArea {
  id: string;
  label: string;
  href: string;
  blurb: string;
  partner?: string;
  services: MenuService[];
}

export function buildServiceMenu(): MenuArea[] {
  return pillars.map((p) => ({
    id: p.id,
    label: p.name,
    href: p.href ?? `/services#${p.id}`,
    blurb: p.description,
    partner: p.partnerNote,
    services: p.items
      .filter((i): i is { label: string; href: string } => Boolean(i.href))
      .map((i) => {
        const slug = i.href.split("/").pop()!;
        return {
          label: i.label,
          href: i.href,
          items: specialismsFor(slug).map((s) => ({
            label: s.name,
            href: `${i.href}/${s.slug}`,
            tagline: s.tagline,
          })),
        };
      }),
  }));
}

/* ---------------- Journal tree: Topic › Article › preview ---------------- */

export interface MenuPost {
  label: string;
  href: string;
  excerpt: string;
  image: string;
  readTime: string;
  tag: string;
  service?: { label: string; href: string };
}
export interface MenuTopic {
  id: string;
  href: string;
  label: string;
  blurb: string;
  posts: MenuPost[];
}

export function buildJournalMenu(): MenuTopic[] {
  return blogTopics.map((t) => ({
    id: t.id,
    href: `/blog/topic/${t.id}`,
    label: t.label,
    blurb: t.blurb,
    posts: postsForTopic(t).map((b) => {
        const svc = allServices.find((s) => s.relatedPosts.includes(b.slug));
        return {
          label: b.title.split(":")[0],
          href: `/blog/${b.slug}`,
          excerpt: b.excerpt,
          image: b.image,
          readTime: b.readTime,
          tag: b.tag,
          service: svc ? { label: svc.name, href: `/services/${svc.slug}` } : undefined,
        };
      }),
  }));
}
