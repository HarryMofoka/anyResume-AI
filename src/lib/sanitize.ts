/**
 * Input sanitization helpers to prevent XSS and script injection.
 */

/**
 * Strips dangerous HTML tags and script tags from text inputs.
 */
export function sanitizeText(input: string | null | undefined): string {
  if (!input) return '';
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+\s*=\s*(['"]?)[^'"]*\1/gi, '')
    .replace(/javascript:/gi, '')
    .trim();
}

/**
 * Truncates text to a maximum character limit safely.
 */
export function limitLength(input: string, maxLength: number): string {
  if (!input) return '';
  return input.slice(0, maxLength);
}
