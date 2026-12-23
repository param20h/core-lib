/**
 * Normalizes an authentication token by removing surrounding whitespace only.
 * Preserves case sensitivity, internal characters, and full token length.
 */
export function normalizeToken(token: string): string {
  if (typeof token !== "string") {
    return "";
  }
  return token.trim();
}
