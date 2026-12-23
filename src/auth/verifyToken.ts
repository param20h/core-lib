import { normalizeToken } from "../utils/normalizeToken";

/**
 * Internal token verification helper (unexported from public package contract).
 */
export function internalVerifyToken(token: string): boolean {
  const normalized = normalizeToken(token);
  if (!normalized) {
    return false;
  }
  return normalized.length >= 8;
}
