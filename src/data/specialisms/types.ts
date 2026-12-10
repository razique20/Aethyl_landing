/** A focused specialist service under a main service, e.g. Custom dashboards › Power BI development. */
export interface Specialism {
  slug: string;
  /** The main service slug this sits under. */
  parent: string;
  /** Short name used in menus and cards. */
  name: string;
  /** One-line summary for menus and cards. */
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  features: [string, string][];
  faqs: { q: string; a: string }[];
}
