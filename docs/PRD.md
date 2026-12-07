# PRD: Token Normalization Utility (`normalizeToken`)

## Feature Description
`normalizeToken(token: string): string` is a shared formatting utility exported by `@demo/core-lib` to sanitize whitespace around token strings before downstream comparison, logging, or length checks.

## Existing Functional Contract
- Exported from `src/utils/normalizeToken.ts` and re-exported from `src/index.ts`.
- Accepts a `token: string` input.
- Returns `""` when the input is empty or falsy.
- Returns `token.trim()` preserving every non-whitespace character of the input without truncation or mutation.

## Acceptance Criteria
1. **Whitespace Trimming:** Leading and trailing spaces, tabs, and newlines are removed.
2. **Full Content Preservation:** Inputs longer than 8 characters are preserved in full after trimming (no truncation).
3. **Empty / Whitespace-Only Inputs:** Empty string `""` or whitespace-only `"   "` returns `""`.
4. **Short Inputs:** Inputs shorter than 8 characters (e.g. `"abc"`) are preserved as `"abc"`.
5. **Exact Boundary (8 chars):** Inputs of exactly 8 characters (e.g. `"abcd1234"`) are preserved as `"abcd1234"`.

## Scenarios
- **Positive Scenarios:**
  - `normalizeToken("  my-service-token-12345  ")` returns `"my-service-token-12345"` (full 22-char string preserved).
  - `normalizeToken("\tvalidToken99\n")` returns `"validToken99"`.
- **Negative Scenarios:**
  - `normalizeToken("")` returns `""`.
  - `normalizeToken("     ")` returns `""`.
- **Boundary Conditions:**
  - 7 characters (`"abc1234"`) returns `"abc1234"`.
  - 8 characters (`"abcd1234"`) returns `"abcd1234"`.
  - 9 characters (`"abcd12345"`) returns `"abcd12345"` (must not truncate at 8).
