interface CacheEntry<T> {
  value: T;
  updatedAt: number;
}

interface SwrOptions {
  freshMs?: number;
  staleMs?: number;
}

const globalStore = globalThis as typeof globalThis & {
  __tooltySwrCache?: Map<string, CacheEntry<unknown>>;
  __tooltySwrInflight?: Map<string, Promise<unknown>>;
};

function getCacheMap(): Map<string, CacheEntry<unknown>> {
  if (!globalStore.__tooltySwrCache) {
    globalStore.__tooltySwrCache = new Map();
  }
  return globalStore.__tooltySwrCache;
}

function getInflightMap(): Map<string, Promise<unknown>> {
  if (!globalStore.__tooltySwrInflight) {
    globalStore.__tooltySwrInflight = new Map();
  }
  return globalStore.__tooltySwrInflight;
}

/**
 * Stale-while-revalidate process-memory cache with in-flight deduplication.
 * Keeps long-running Node requests instant while refreshing upstream data silently.
 */
export async function withSwrCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: SwrOptions = {}
): Promise<T> {
  const freshMs = options.freshMs ?? 120_000;
  const staleMs = options.staleMs ?? 30 * 60_000;
  const cache = getCacheMap();
  const inflight = getInflightMap();
  const now = Date.now();
  const existing = cache.get(key) as CacheEntry<T> | undefined;

  const triggerRefresh = (): Promise<T> => {
    const active = inflight.get(key) as Promise<T> | undefined;
    if (active) return active;

    const promise = fetcher()
      .then((value) => {
        cache.set(key, { value, updatedAt: Date.now() });
        return value;
      })
      .finally(() => {
        inflight.delete(key);
      });

    inflight.set(key, promise);
    return promise;
  };

  if (existing) {
    const age = now - existing.updatedAt;
    if (age < freshMs) {
      return existing.value;
    }
    if (age < staleMs) {
      void triggerRefresh().catch(() => undefined);
      return existing.value;
    }
  }

  try {
    return await triggerRefresh();
  } catch (err) {
    if (existing) {
      return existing.value;
    }
    throw err;
  }
}

export function getSwrCachePeek<T>(key: string, maxAgeMs = 30 * 60_000): T | null {
  const entry = getCacheMap().get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  if (Date.now() - entry.updatedAt > maxAgeMs) return null;
  return entry.value;
}

export function invalidateSwrCache(prefixOrKey?: string): void {
  const cache = getCacheMap();
  if (!prefixOrKey) {
    cache.clear();
    return;
  }
  for (const key of cache.keys()) {
    if (key === prefixOrKey || key.startsWith(prefixOrKey)) {
      cache.delete(key);
    }
  }
}
