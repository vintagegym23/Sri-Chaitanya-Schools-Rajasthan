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

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/** "Six" for 6, as the design writes small counts at the start of a sentence. */
export function numberWord(n: number): string {
  return words[n] ?? String(n);
}

/** "For 2027–28." in development / with a session; null in production without one. */
export function admissionsSessionSentence(): string | null {
  const session = pending(site.admissionSession, '[session to be confirmed]');
  return session ? `For ${session}.` : null;
}
