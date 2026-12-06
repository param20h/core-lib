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

/**
 * Validates whether the provided token satisfies strict security requirements:
 * non-empty after normalization, at least 12 characters, with >= 1 uppercase letter and >= 1 digit.
 */
export function isStrictToken(token: string): boolean {
  const normalized = normalizeToken(token);
  if (!normalized || normalized.length < 12) {
    return false;
  }
  return /[A-Z]/.test(normalized) && /\d/.test(normalized);
}
