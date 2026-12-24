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

/** Line under the hero name: "Jaipur, Rajasthan", or "Rajasthan" when the city is the branch. */
export const branchArea = (b: Branch) => (b.city && b.city !== b.name ? `${b.city}, ${site.region}` : site.region);

/** "tel:" link for a phone number written for people, e.g. "+91 75208 66470". */
export const telHref = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  return `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
};
