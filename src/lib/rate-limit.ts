/**
 * In-memory sliding window rate limiter for API endpoints.
 */

interface RateLimitStore {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitStore>();

/**
 * Checks whether an IP or identifier has exceeded the request threshold.
 * @param identifier Client IP or token
 * @param limit Maximum allowed requests per window
 * @param windowMs Time window in milliseconds (default: 60s)
 */
export function rateLimit(identifier: string, limit = 60, windowMs = 60000): { success: boolean; limit: number; remaining: number; reset: number } {
  const now = Date.now();
  const record = store.get(identifier);

  if (!record || now > record.resetAt) {
    const resetAt = now + windowMs;
    store.set(identifier, { count: 1, resetAt });
    return { success: true, limit, remaining: limit - 1, reset: resetAt };
  }

  if (record.count >= limit) {
    return { success: false, limit, remaining: 0, reset: record.resetAt };
  }

  record.count += 1;
  return { success: true, limit, remaining: limit - record.count, reset: record.resetAt };
}
