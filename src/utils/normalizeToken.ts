/**
 * Trims leading and trailing whitespace and strips internal carriage returns / null bytes.
 */
export function normalizeToken(token: string): string {
  if (!token || typeof token !== "string") {
    return "";
  }
  return token.trim().replace(/[\r\n\0]/g, "");
}
