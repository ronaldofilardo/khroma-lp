const MAX_SUBMISSIONS_PER_WINDOW = 5;
const WINDOW_DURATION_MS = 60_000;
const EVICTION_THRESHOLD = 500;

const submissionTimestampsByIp = new Map<string, number[]>();

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

function pruneExpiredEntries(windowStart: number): void {
  for (const [ipKey, timestamps] of submissionTimestampsByIp.entries()) {
    const active = timestamps.filter((timestamp) => timestamp > windowStart);
    if (active.length === 0) {
      submissionTimestampsByIp.delete(ipKey);
    } else {
      submissionTimestampsByIp.set(ipKey, active);
    }
  }
}

export function checkIpRateLimit(
  clientIp: string,
  nowMs: number = Date.now(),
): RateLimitDecision {
  const normalizedIp = clientIp.trim() || 'unknown';
  const windowStart = nowMs - WINDOW_DURATION_MS;

  if (submissionTimestampsByIp.size > EVICTION_THRESHOLD) {
    pruneExpiredEntries(windowStart);
  }

  const recentTimestamps = (submissionTimestampsByIp.get(normalizedIp) ?? []).filter(
    (timestamp) => timestamp > windowStart,
  );

  if (recentTimestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    const oldestRelevant = recentTimestamps[0] ?? nowMs;
    const remainingMs = Math.max(1000, WINDOW_DURATION_MS - (nowMs - oldestRelevant));
    submissionTimestampsByIp.set(normalizedIp, recentTimestamps);
    return { allowed: false, retryAfterSeconds: Math.ceil(remainingMs / 1000) };
  }

  recentTimestamps.push(nowMs);
  submissionTimestampsByIp.set(normalizedIp, recentTimestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimiter(): void {
  submissionTimestampsByIp.clear();
}
