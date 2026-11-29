export function normalizeToken(token: string): string {
  if (!token) {
    return "";
  }
  return token.trim();
}
