import type { LocalCopy } from "./types";
import { softwareCopy } from "./software";
import { marketingCopy } from "./marketing";
import { financeCopy } from "./finance";
import { localTitles } from "./titles";

export type { LocalCopy };

const all: Record<string, LocalCopy> = { ...softwareCopy, ...marketingCopy, ...financeCopy };

/** The page's own headline, e.g. "Purchase order and shipment automation for Chicago logistics". */
export function getLocalTitle(serviceSlug: string, city: string): string | undefined {
  return localTitles[`${serviceSlug}/${city}`];
}

export function getLocalCopy(serviceSlug: string, city: string): LocalCopy | undefined {
  return all[`${serviceSlug}/${city}`];
}
