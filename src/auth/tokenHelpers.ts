import { normalizeToken } from "../utils/normalizeToken";

/**
 * Trims whitespace and strips a leading case-insensitive "Bearer " prefix if present.
 */
export function stripBearerPrefix(token: string): string {
  const normalized = normalizeToken(token);
  return normalized.replace(/^bearer\s+/i, "");
}

/**
 * Validates whether a normalized token meets the minimum length requirement (default 8).
 */
export function hasMinTokenLength(token: string, minLength: number = 8): boolean {
  const normalized = normalizeToken(token);
  return normalized.length >= minLength;
}
