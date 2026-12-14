import axios from 'axios'
import { ENDPOINTS } from '../constants/endpoints.js'
import {
  getApiBaseUrl,
  getCentralApiBaseUrl,
  getTenantId,
  isApiDebugEnabled,
  isDevApiProxyEnabled,
} from '../config/apiEnv.js'
import { useAuthStore } from '../../store/useAuthStore.js'
import {
  clearInflightGet,
  clearRequestCache,
  getCachedGet,
  getInflightGet,
  makeGetCacheKey,
  setCachedGet,
  setInflightGet,
  shouldPersistGet,
} from './requestCache.js'

/** Use on all Super Admin / Central API calls. */
export const CENTRAL_REQUEST_CONFIG = {
  skipTenantHeader: true,
  useCentralBase: true,
}

const AUTH_SKIP_REFRESH_PATHS = [
  '/auth/login',
  '/auth/password/',
  '/auth/accept-invite',
  '/auth/refresh',
  '/auth/mfa',
  '/auth/logout',
]

function shouldSkipTokenRefresh(config) {
  const url = config?.url ?? ''
  return AUTH_SKIP_REFRESH_PATHS.some((path) => url.includes(path))
}

let refreshPromise = null

async function tryRefreshTenantToken() {
  const { user, token } = useAuthStore.getState()
  const sessionId = user?.sessionId

  if (!token || !sessionId || user?.scope !== 'tenant') {
    return null
  }

  if (!refreshPromise) {
    refreshPromise = apiClient
      .post(ENDPOINTS.TENANT.AUTH.REFRESH, { session_id: sessionId })
      .then((response) => {
        const data = response.data?.data ?? response.data
        const newToken = data?.token ?? null

        if (newToken) {
          useAuthStore.getState().setToken(newToken)

          if (data?.session_id) {
            useAuthStore.getState().setUser({
              ...user,
              sessionId: data.session_id,
            })
          }
        }

        return newToken
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}

const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  const tenantId = getTenantId()
  const skipTenantHeader = Boolean(config.skipTenantHeader)
  const useCentralBase = Boolean(config.useCentralBase)

  if (useCentralBase && !isDevApiProxyEnabled()) {
    config.baseURL = getCentralApiBaseUrl()
  }

  if (tenantId && !skipTenantHeader) {
    config.headers['X-Tenant-ID'] = tenantId
  }

  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }

  delete config.skipTenantHeader
  delete config.useCentralBase

  if (isApiDebugEnabled()) {
    const method = (config.method ?? 'get').toUpperCase()
    const url = `${config.baseURL ?? ''}${config.url ?? ''}`
    console.info(`[API] → ${method} ${url}`)
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => {
    if (isApiDebugEnabled()) {
      const method = (response.config.method ?? 'get').toUpperCase()
      const url = `${response.config.baseURL ?? ''}${response.config.url ?? ''}`
      console.info(`[API] ✓ ${method} ${url} — ${response.status}`)
    }

    return response
  },
  async (error) => {
    if (isApiDebugEnabled() && error?.config) {
      const method = (error.config.method ?? 'get').toUpperCase()
      const url = `${error.config.baseURL ?? ''}${error.config.url ?? ''}`
      const status = error.response?.status ?? 'NETWORK_ERROR'
      console.error(`[API] ✗ ${method} ${url} — ${status}`)
    }

    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !shouldSkipTokenRefresh(originalRequest)
    ) {
      originalRequest._retry = true

      try {
        const newToken = await tryRefreshTenantToken()

        if (newToken) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`
          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        useAuthStore.getState().clearAuth()
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  },
)

function withoutCacheFlags(config = {}) {
  const { skipCache, ...rest } = config
  return { rest, skipCache: Boolean(skipCache) }
}

function withCacheInvalidation(promise) {
  return promise.finally(() => {
    clearRequestCache()
  })
}

export function get(url, config = {}) {
  const { rest, skipCache } = withoutCacheFlags(config)
  const key = makeGetCacheKey(url, rest)
  const persist =
    !skipCache && rest.responseType !== 'blob' && shouldPersistGet(url)

  if (persist) {
    const cached = getCachedGet(key)
    if (cached) return Promise.resolve(cached)
  }

  const pending = getInflightGet(key)
  if (pending) return pending

  const promise = apiClient
    .get(url, rest)
    .then((response) => {
      if (persist) setCachedGet(key, response)
      return response
    })
    .finally(() => {
      clearInflightGet(key)
    })

  setInflightGet(key, promise)
  return promise
}

export const post = (url, data, config = {}) =>
  withCacheInvalidation(apiClient.post(url, data, config))

export const put = (url, data, config = {}) =>
  withCacheInvalidation(apiClient.put(url, data, config))

export const patch = (url, data, config = {}) =>
  withCacheInvalidation(apiClient.patch(url, data, config))

export const del = (url, config = {}) =>
  withCacheInvalidation(apiClient.delete(url, config))

export default apiClient
