/**
 * Enquiry submission. There is no backend yet: set VITE_ENQUIRY_ENDPOINT to
 * post the enquiry as JSON. Without it, development accepts the enquiry
 * locally (and logs it) and production reports an error rather than pretend
 * the enquiry was sent.
 */
export type EnquirySource = 'enquiry-form' | 'branch-form' | 'popup';

export interface Enquiry {
  branch: string;
  name: string;
  phone: string;
  email: string;
  class: string;
  message: string;
  source: EnquirySource;
  /** Honeypot. Real visitors leave it empty. */
  website: string;
}

/**
 * Indian mobile or landline: optional +91 or 0, then 10 digits (a mobile
 * number, or STD code plus number). Spaces, brackets and hyphens are allowed.
 */
export function isIndianPhone(value: string): boolean {
  const digits = value.replace(/[\s()-]/g, '');
  return /^(?:\+?91|0)?[1-9]\d{9}$/.test(digits);
}

export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  if (enquiry.website) return; // honeypot filled: drop silently
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...enquiry, time: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`);
    return;
  }
  if (import.meta.env.DEV) {
    console.info('[enquiry, not sent: no endpoint configured]', enquiry);
    return;
  }
  throw new Error('No enquiry endpoint configured');
}
