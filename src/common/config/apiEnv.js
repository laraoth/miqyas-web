/**
 * Single source for API environment configuration.
 * Base URL and tenant context must never be hardcoded in services or components.
 */

function trimTrailingSlash(url) {
  if (!url) return ''
  return url.endsWith('/') ? url.slice(0, -1) : url
}

export function isDevApiProxyEnabled() {
  return import.meta.env.DEV && import.meta.env.VITE_API_PROXY !== 'false'
}

export function getApiBaseUrl() {
  // In dev, route through Vite proxy so request/response logs appear in the terminal.
  if (isDevApiProxyEnabled()) {
    return ''
  }

  return trimTrailingSlash(import.meta.env.VITE_API_BASE_URL ?? '')
}

/** Central / Super Admin API host — separate from tenant API. */
export function getCentralApiBaseUrl() {
  if (isDevApiProxyEnabled()) {
    return ''
  }

  return trimTrailingSlash(
    import.meta.env.VITE_CENTRAL_API_BASE_URL || 'http://localhost',
  )
}

export function getTenantId() {
  return import.meta.env.VITE_TENANT_ID ?? ''
}

export function isApiDebugEnabled() {
  return import.meta.env.DEV && import.meta.env.VITE_API_DEBUG === 'true'
}
