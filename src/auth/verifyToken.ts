import { normalizeToken } from "../utils/normalizeToken";

const EMBEDDED_WHITESPACE_RE = /\s/;

/**
 * Validates whether the provided token is structurally valid after normalization:
 * non-empty, no embedded whitespace, and at least 8 characters long.
 */
export function verifyToken(token: string): boolean {
  if (typeof token !== "string") {
    return false;
  }
  const normalized = normalizeToken(token);
  if (!normalized || EMBEDDED_WHITESPACE_RE.test(normalized)) {
    return false;
  }
  return normalized.length >= 8;
}
