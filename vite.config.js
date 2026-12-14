import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function proxyEntry(apiTarget, hostFallback) {
  let target = apiTarget
  let hostHeader = hostFallback

  try {
    const url = new URL(apiTarget)
    const port = url.port || (url.protocol === 'https:' ? '443' : '80')
    hostHeader = url.hostname
    target = `${url.protocol}//127.0.0.1:${port}`
  } catch {
    // Keep the original target when the URL cannot be parsed.
  }

  return {
    target,
    changeOrigin: true,
    configure(proxy) {
      proxy.on('proxyReq', (proxyReq, req) => {
        req.__apiStartedAt = Date.now()
        if (hostHeader && !proxyReq.headersSent) {
          proxyReq.setHeader('Host', hostHeader)
        }
        const method = req.method ?? 'GET'
        console.log(`[API] → ${method} ${req.url}`)
      })

      proxy.on('proxyRes', (proxyRes, req) => {
        const method = req.method ?? 'GET'
        const elapsed = Date.now() - (req.__apiStartedAt || Date.now())
        console.log(
          `[API] ✓ ${method} ${req.url} — ${proxyRes.statusCode ?? 0} (${elapsed}ms)`,
        )
      })

      proxy.on('error', (err, req) => {
        const method = req.method ?? 'GET'
        console.error(`[API] ✗ ${method} ${req.url} — ${err.message}`)
      })
    },
  }
}

function createDevApiProxy(tenantTarget, centralTarget) {
  return {
    '/api/v1/admin': proxyEntry(centralTarget, 'localhost'),
    '/api': proxyEntry(tenantTarget, 'alpha-engine.localhost'),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = env.VITE_API_BASE_URL || 'http://alpha-engine.localhost'
  const centralTarget = env.VITE_CENTRAL_API_BASE_URL || 'http://localhost'
  const proxyEnabled = env.VITE_API_PROXY !== 'false'

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: proxyEnabled
      ? {
          proxy: createDevApiProxy(apiTarget, centralTarget),
        }
      : undefined,
  }
})
