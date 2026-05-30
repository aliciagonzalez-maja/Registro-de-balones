const ipRequests = new Map<string, { count: number; resetAt: number }>();
const userRequests = new Map<string, { count: number; resetAt: number }>();

const WINDOW_MS = 60_000;
const MAX_IP_REQUESTS = 30;
const MAX_USER_REQUESTS = 60;

/**
 * Checks whether the given IP has remaining capacity within the IP rate-limit window.
 * Returns `allowed: true` and the number of requests remaining, or `allowed: false`
 * with `remaining: 0` if the limit is exceeded.
 */
export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  return checkLimit(ipRequests, ip, MAX_IP_REQUESTS);
}

/**
 * Checks whether the given authenticated user has remaining capacity within the
 * per-user rate-limit window.  The per-user allowance is higher than the IP-level
 * allowance so that legitimate users behind a shared IP are not blocked.
 */
export function checkUserRateLimit(userId: string): { allowed: boolean; remaining: number } {
  return checkLimit(userRequests, userId, MAX_USER_REQUESTS);
}

function checkLimit(
  store: Map<string, { count: number; resetAt: number }>,
  key: string,
  max: number
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: max - 1 };
  }

  entry.count++;

  if (entry.count > max) {
    return { allowed: false, remaining: 0 };
  }

  return { allowed: true, remaining: max - entry.count };
}

/** Prevent memory leak — clean stale entries every 5 min */
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of ipRequests) {
      if (now > entry.resetAt) ipRequests.delete(key);
    }
    for (const [key, entry] of userRequests) {
      if (now > entry.resetAt) userRequests.delete(key);
    }
  }, 300_000);
}
