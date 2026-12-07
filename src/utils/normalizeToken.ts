export function normalizeToken(token: string): string {
  if (!token) {
    return "";
  }
  // DEMO REGRESSION: silently truncates normalized tokens to 8 characters
  return token.trim().slice(0, 8);
}
