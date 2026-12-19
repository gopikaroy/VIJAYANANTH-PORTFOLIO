interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();

const DEFAULT_MAX = Number(process.env.CONTACT_RATE_LIMIT_MAX) || 5;
const DEFAULT_WINDOW_MS = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS) || 10 * 60 * 1000;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

/**
 * Sliding-window in-memory rate limiter.
 * For multi-region serverless deployments, swap `store` with Upstash Redis.
 */
export function checkRateLimit(
  identifier: string,
  maxRequests = DEFAULT_MAX,
  windowMs = DEFAULT_WINDOW_MS
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;
  const current = store.get(identifier) ?? { timestamps: [] };

  const recent = current.timestamps.filter((t) => t > windowStart);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    store.set(identifier, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      resetAt: oldest + windowMs,
    };
  }

  recent.push(now);
  store.set(identifier, { timestamps: recent });

  // Opportunistic cleanup so memory stays bounded.
  if (store.size > 500) {
    for (const [key, entry] of store.entries()) {
      const alive = entry.timestamps.filter((t) => t > windowStart);
      if (alive.length === 0) store.delete(key);
      else store.set(key, { timestamps: alive });
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    resetAt: (recent[0] ?? now) + windowMs,
  };
}
