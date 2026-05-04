/**
 * In-memory token bucket rate limiter for API routes. Per-IP, sliding window.
 *
 * Limitations:
 *   - State lives in the Node process — Vercel serverless functions have
 *     short-lived processes, so this prevents drive-by abuse but won't
 *     block a determined attacker. Swap for Upstash Redis or Supabase RPC
 *     when traffic warrants it (see docs/supabase-setup.md §6 for the
 *     SQL recipe).
 *
 * Usage in an API route:
 *
 *   const ip = getClientIp(req);
 *   if (!rateLimit(ip, { max: 5, windowMs: 60_000 })) {
 *     return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });
 *   }
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 5_000; // bound memory; LRU-ish via opportunistic GC

interface RateLimitOptions {
  max: number;
  windowMs: number;
}

export function rateLimit(key: string, opts: RateLimitOptions): boolean {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt < now) {
    if (buckets.size > MAX_BUCKETS) {
      // Drop the oldest 10% to keep memory bounded.
      const toDelete = Math.floor(MAX_BUCKETS * 0.1);
      let i = 0;
      for (const k of buckets.keys()) {
        buckets.delete(k);
        if (++i >= toDelete) break;
      }
    }
    buckets.set(key, { count: 1, resetAt: now + opts.windowMs });
    return true;
  }

  if (existing.count >= opts.max) return false;
  existing.count += 1;
  return true;
}

/** Get the originating client IP from a Next.js Request. */
export function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}
