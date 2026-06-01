const ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:54321",
  "https://kymumymmubyfzsljrfmn.supabase.co",
];

const FORWARDED_ORIGIN_PATTERNS = [
  /^https:\/\/registro-de-balones(-[a-z0-9]+)?\.vercel\.app$/,
  /^https:\/\/registro-de-balones\.pages\.dev$/,
  /^https:\/\/registro-de-balones\.workers\.dev$/,
];

/**
 * Ensures a redirect destination is safe before returning it.  Only absolute
 * URLs whose origin appears on the allowlist, or relative paths, are accepted.
 * Everything else falls back to the given fallback path (default `/`).
 */
export function safeRedirect(destination: string, fallback: string = "/"): string {
  try {
    const url = new URL(destination, "http://localhost");
    const origin = url.origin;

    if (ALLOWED_ORIGINS.includes(origin)) return destination;
    if (FORWARDED_ORIGIN_PATTERNS.some((p) => p.test(origin))) return destination;

    // Relative paths are safe
    if (destination.startsWith("/")) return destination;
  } catch {
    // Invalid URL — use fallback
  }

  return fallback;
}
