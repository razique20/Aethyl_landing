/** Copy written specifically for one service in one city. */
export interface LocalCopy {
  /** Opening paragraph, unique to this service and city. */
  intro: string;
  /** Three local considerations: [title, text]. */
  points: [string, string][];
  /** A question buyers in this city ask about this service. */
  faq: { q: string; a: string };
}
