/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'node:path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Vrinda LLB Study Portal',
        short_name: 'Vrinda LLB',
        description: 'B.A. LL.B. Academic Companion — syllabus, study material, notes, tasks, and more.',
        theme_color: '#7e0d0d',
        background_color: '#fdf5f5',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // App shell (JS/CSS/HTML) is precached automatically. The large study
        // material PDFs are intentionally NOT precached (that would force a huge
        // download on first install) — instead they're cached on-demand the
        // first time each one is opened, via the runtime rule below, so anything
        // she's already viewed stays available offline afterwards.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        // Loading a file in an <iframe> (e.g. the PDF preview) is a browser
        // "navigation" request, same as loading a page. Without this, the SPA
        // fallback below (needed so client-side routes like /syllabus work
        // offline) would intercept those iframe requests too and serve
        // index.html instead of the actual file — the file's own extension in
        // the last path segment is what distinguishes a real asset from an
        // app route.
        navigateFallbackDenylist: [/\/[^/?]+\.[^/?]+$/],
        runtimeCaching: [
          {
            urlPattern: /\/study-material\/.*\.pdf$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'study-material-pdfs',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 180, // 180 days
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    css: true,
  },
})
