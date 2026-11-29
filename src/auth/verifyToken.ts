import { normalizeToken } from "../utils/normalizeToken";

const MINIMUM_TOKEN_LENGTH = 8;

/**
 * Validates whether the provided token is non-empty and meets minimum format requirements.
 */
export function verifyToken(token: string): boolean {
  if (typeof token !== "string" || token.length < MINIMUM_TOKEN_LENGTH) {
    return false;
  }
  const normalized = normalizeToken(token);
  return normalized.length >= MINIMUM_TOKEN_LENGTH;
}
