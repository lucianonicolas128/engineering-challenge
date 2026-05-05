import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// vite-plugin-compress-js was removed because it interferes with the dev server,
// causing /api proxy requests to hang indefinitely without a response.
// Asset compression should be handled by the web server (e.g. nginx) in production.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4001',
        changeOrigin: true,
      },
    },
  },
})