/**
 * Cloudflare Workers Cache APIを使ったキャッシュユーティリティ
 */

const CACHE_NAME = "portfolio-cache-v1"

interface CacheOptions<T = unknown> {
  /** キャッシュの有効期限（秒） */
  maxAge: number
  /** stale-while-revalidateの期間（秒） */
  staleWhileRevalidate?: number
  /** falseを返す場合はキャッシュに保存しない（例: エラー結果をキャッシュしない） */
  shouldCache?: (data: T) => boolean
}

// Cloudflare Workers固有のcaches.defaultを使用するための型
type CloudflareCacheStorage = CacheStorage & { default: Cache }

/**
 * Workers環境でのみキャッシュを使用する
 */
function isWorkersEnvironment(): boolean {
  return typeof caches !== "undefined" && "default" in caches
}

function getWorkersCache(): Cache {
  return (caches as CloudflareCacheStorage).default
}

/**
 * キャッシュからデータを取得、なければfetchして保存
 */
export async function fetchWithCache<T>(
  url: string,
  options: CacheOptions<T>,
  fetcher: () => Promise<T>,
  waitUntil?: (promise: Promise<unknown>) => void,
): Promise<T> {
  // Workers環境でない場合は直接フェッチ
  if (!isWorkersEnvironment()) {
    return fetcher()
  }

  const cache = getWorkersCache()
  const cacheKey = new Request(`https://cache.internal/${CACHE_NAME}/${url}`)
  // Cache API は stale-while-revalidate を解釈しないため、更新中も古い値を参照できる期間まで保持する。
  const retention = options.maxAge + (options.staleWhileRevalidate ?? 0)

  // キャッシュを確認
  const cachedResponse = await cache.match(cacheKey)

  if (cachedResponse) {
    const cachedData = await cachedResponse.json()
    const age =
      (Date.now() -
        new Date(cachedResponse.headers.get("date") || 0).getTime()) /
      1000

    // まだ新鮮な場合はそのまま返す
    if (age < options.maxAge) {
      return cachedData as T
    }

    // stale-while-revalidate期間内なら古いデータを返しつつバックグラウンドで更新
    if (
      options.staleWhileRevalidate &&
      age < options.maxAge + options.staleWhileRevalidate
    ) {
      // バックグラウンドで更新（waitUntilでWorkerのライフタイムを延長）
      const revalidatePromise = fetcher()
        .then(async (newData) => {
          if (options.shouldCache?.(newData) ?? true) {
            await cacheResponse(cache, cacheKey, newData, retention)
          }
        })
        .catch(console.error)
      waitUntil?.(revalidatePromise)

      return cachedData as T
    }
  }

  // キャッシュがないか期限切れの場合は新規フェッチ
  const data = await fetcher()
  if (options.shouldCache?.(data) ?? true) {
    await cacheResponse(cache, cacheKey, data, retention)
  }

  return data
}

async function cacheResponse(
  cache: Cache,
  key: Request,
  data: unknown,
  retention: number,
): Promise<void> {
  const response = new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json",
      Date: new Date().toUTCString(),
      "Cache-Control": `public, max-age=${retention}`,
    },
  })
  await cache.put(key, response)
}

/**
 * タイムアウト付きfetch
 */
export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 5000,
): Promise<Response> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    return response
  } finally {
    clearTimeout(timeoutId)
  }
}

/**
 * URLから安定したハッシュIDを生成
 */
export function generateStableId(input: string): string {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // 32bit整数に変換
  }
  return Math.abs(hash).toString(36)
}
