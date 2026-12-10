import type { Specialism } from "./types";
import { softwareSpecialisms } from "./software";
import { marketingSpecialisms } from "./marketing";
import { financeSpecialisms } from "./finance";

export type { Specialism };

export const specialisms: Specialism[] = [...softwareSpecialisms, ...marketingSpecialisms, ...financeSpecialisms];

export function specialismsFor(serviceSlug: string): Specialism[] {
  return specialisms.filter((s) => s.parent === serviceSlug);
}

export function getSpecialism(serviceSlug: string, slug: string): Specialism | undefined {
  return specialisms.find((s) => s.parent === serviceSlug && s.slug === slug);
}
