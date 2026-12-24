/**
 * Static data for the frontend. Every page reads through this module, so a
 * backend can replace the JSON later without touching the pages.
 */
import branchesJson from './branches.json';
import siteJson from './site.json';
import newsJson from './news.json';
import testimonialsJson from './testimonials.json';
import type { Branch, NewsItem, Site, Testimonial } from './types';

export type * from './types';

export const site = siteJson as Site;
export const branches = branchesJson as Branch[];
export const news = newsJson as NewsItem[];
export const testimonials = testimonialsJson as Testimonial[];

export function getBranch(slug: string): Branch | undefined {
  return branches.find((b) => b.slug === slug);
}

export const branchPath = (b: Branch) => `/branches/${b.slug}`;

/** Branches announced but not yet named (9 to 14). Never pages. */
export const unnamedBranchNumbers: number[] = Array.from(
  { length: Math.max(0, site.totalBranches - branches.length) },
  (_, i) => branches.length + i + 1,
);

/** Classes offered by a branch, for the class drop-downs. */
export const stagesFor = (b: Branch) =>
  b.hasSenior ? ['Nursery', 'Primary', 'Middle', 'Senior'] : ['Nursery', 'Primary', 'Middle'];
