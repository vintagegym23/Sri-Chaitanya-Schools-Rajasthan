/**
 * Sentences that read differently once content is missing. Each returns the
 * reference wording when the value is known (or in development), and a
 * version that reads properly without it in production.
 */
import { site } from '../data';
import { pending } from './placeholders';

/** "Admissions open for 2027–28" / "Admissions open". */
export function admissionsBadge(): string {
  const session = pending(site.admissionSession, '[session to be confirmed]');
  return session ? `Admissions open for ${session}` : 'Admissions open';
}
