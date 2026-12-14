const GET_CACHE_TTL_MS = 20_000

const inflightGets = new Map()
const getResponseCache = new Map()

const NO_TTL_URL_PATTERN =
  /\/exam-sessions\/[0-9a-f-]{36}(?:\?|$)|\/current-question(?:\?|$)|\/responses(?:\?|$)|\/heartbeat(?:\?|$)|\/proctor-events(?:\?|$)/i

export function makeGetCacheKey(url, config = {}) {
  const params = config.params ? JSON.stringify(config.params) : ''
  const scope = config.useCentralBase ? 'central' : 'tenant'
  return `get|${scope}|${url}|${params}`
}

export function shouldPersistGet(url) {
  return !NO_TTL_URL_PATTERN.test(String(url ?? ''))
}

export function getCachedGet(key) {
  const cached = getResponseCache.get(key)
  if (!cached) return null
  if (cached.expiresAt <= Date.now()) {
    getResponseCache.delete(key)
    return null
  }
  return cached.response
}

export function setCachedGet(key, response) {
  getResponseCache.set(key, {
    expiresAt: Date.now() + GET_CACHE_TTL_MS,
    response,
  })
}

export function getInflightGet(key) {
  return inflightGets.get(key) ?? null
}

export function setInflightGet(key, promise) {
  inflightGets.set(key, promise)
}

export function clearInflightGet(key) {
  inflightGets.delete(key)
}

export function clearRequestCache() {
  getResponseCache.clear()
}

export function clearAllRequestState() {
  inflightGets.clear()
  getResponseCache.clear()
}
