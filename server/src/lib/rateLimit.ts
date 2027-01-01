// Small in-memory limiters for failed logins, password resets and AI calls.
// They reset when the server restarts, which is fine for this project.

type Entry = {
  failures: number;
  resetAt: number;
};

const MAX_ENTRIES = 5000;

function pruneEntries(entries: Map<string, Entry>): void {
  if (entries.size <= MAX_ENTRIES) return;
  const now = Date.now();
  for (const [key, entry] of entries) {
    if (entry.resetAt <= now) entries.delete(key);
  }
}

export function createFailureLimiter(options: { maxFailures: number; windowMs: number }) {
  const entries = new Map<string, Entry>();
  const { maxFailures, windowMs } = options;

  function current(key: string): Entry | undefined {
    const entry = entries.get(key);
    if (entry && entry.resetAt <= Date.now()) {
      entries.delete(key);
      return undefined;
    }
    return entry;
  }

  return {
    isBlocked(key: string): boolean {
      const entry = current(key);
      return entry !== undefined && entry.failures >= maxFailures;
    },
    recordFailure(key: string): void {
      const entry = current(key);
      if (entry) {
        entry.failures += 1;
      } else {
        entries.set(key, { failures: 1, resetAt: Date.now() + windowMs });
      }
      pruneEntries(entries);
    },
    reset(key: string): void {
      entries.delete(key);
    },
  };
}

// Limits how often one key can call a route in a time window (for example AI questions).
export function createCountLimiter(options: { max: number; windowMs: number }) {
  const hits = new Map<string, number[]>();
  const { max, windowMs } = options;

  return {
    // Returns false when the key has used all its calls for now.
    tryConsume(key: string): boolean {
      const now = Date.now();
      const recent = (hits.get(key) ?? []).filter((time) => time > now - windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      if (hits.size > MAX_ENTRIES) {
        for (const [entryKey, times] of hits) {
          if (times.every((time) => time <= now - windowMs)) hits.delete(entryKey);
        }
      }
      return true;
    },
  };
}
