import { normalizeToken } from "../utils/normalizeToken";

/**
 * Validates whether the provided token is non-empty and meets minimum format requirements.
 */
export function verifyToken(token: string): boolean {
  const normalized = normalizeToken(token);
  if (!normalized) {
    return false;
  }
  return normalized.length >= 8;
}
