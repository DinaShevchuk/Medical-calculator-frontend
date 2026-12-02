import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const useHttps = process.env.VITE_HTTPS === 'true'
const certificatePath = resolve(process.cwd(), 'certs/localhost.pem')
const privateKeyPath = resolve(process.cwd(), 'certs/localhost-key.pem')

if (useHttps && (!existsSync(certificatePath) || !existsSync(privateKeyPath))) {
  throw new Error(
    'HTTPS включён, но сертификаты не найдены. Создайте certs/localhost.pem и certs/localhost-key.pem по инструкции LAB7_GUIDE.md.',
  )
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    https: useHttps
      ? { key: readFileSync(privateKeyPath), cert: readFileSync(certificatePath) }
      : undefined,
    proxy: {
      '/api': {
        target: process.env.API_TARGET || 'http://localhost:8090',
        changeOrigin: true,
        // Go API разрешает origin localhost:3000; браузер общается только с этим прокси.
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.setHeader('origin', 'http://localhost:3000')
          })
        },
      },
      '/minio': {
        target: process.env.MINIO_TARGET || 'http://localhost:9000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/minio/, ''),
      },
    },
  },
  preview: { host: '0.0.0.0', port: 4173 },
})
