import { normalizeToken } from "../utils/normalizeToken";

/**
 * Validates whether the provided token is non-empty and meets strict security rules.
 * @param token - Token string to inspect
 * @param strict - Enforces strict validation and uppercase/numeric character requirements
 */
export function verifyToken(token: string, strict: boolean): boolean {
  const normalized = normalizeToken(token);
  if (!normalized) {
    return false;
  }
  if (strict) {
    return normalized.length >= 12 && /[A-Z]/.test(normalized) && /[0-9]/.test(normalized);
  }
  return normalized.length >= 8;
}
