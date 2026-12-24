/**
 * Content still waiting on the school.
 *
 * In development the bracketed reference text shows, so the page matches the
 * approved design. In production the field is left out, and components use a
 * version of the sentence that reads properly without it.
 */
export const SHOW_PLACEHOLDERS: boolean = __SHOW_PLACEHOLDERS__;

/** The confirmed value, else the placeholder in development, else null. */
export function pending<T>(value: T | null | undefined, placeholder: string): T | string | null {
  if (value !== null && value !== undefined && value !== '') return value;
  return SHOW_PLACEHOLDERS ? placeholder : null;
}
