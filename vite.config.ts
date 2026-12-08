import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standard Vite setup for a client-side routed SPA.
// `server.allowedHosts` lets the sandbox preview host and any *.vercel.app
// deployment load the dev/preview server; `vercel.json` handles the SPA
// rewrite in production so every nested route survives a hard refresh.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
})
