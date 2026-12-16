/**
 * A small sliding-window rate limiter kept in memory.
 *
 * Good enough to stop a single script from hammering the form. It resets when
 * the server restarts and each serverless instance keeps its own count, so if
 * the site ever sees real abuse, swap this for a shared store such as Upstash
 * Redis or Vercel KV. The interface stays the same.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  /** Records a hit and reports whether the caller is still under the limit. */
  check(key: string): { allowed: boolean; retryAfterSeconds: number } {
    const now = this.now();
    const windowStart = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((t) => t > windowStart);

    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      const retryAfterMs = recent[0] + this.windowMs - now;
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)),
      };
    }

    recent.push(now);
    this.hits.set(key, recent);
    this.prune(windowStart);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  /** Keeps memory bounded by dropping keys with no recent hits. */
  private prune(windowStart: number) {
    if (this.hits.size < 5_000) return;
    for (const [key, times] of this.hits) {
      if (times.every((t) => t <= windowStart)) this.hits.delete(key);
    }
  }
}
