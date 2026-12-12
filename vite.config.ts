import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['mark.svg'],
      manifest: {
        name: 'CalcOS · Calculus II',
        short_name: 'CalcOS',
        description: 'A personal Calculus II course and competition trainer.',
        theme_color: '#3534bd',
        background_color: '#f7f8fc',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [192, 512].map((n) => ({ src: '/app-' + n + '.png', type: 'image/png', sizes: n + 'x' + n })),
      },
      workbox: { globPatterns: ['**/*.{html,js,css,woff2,svg,png}'], cleanupOutdatedCaches: true },
    }),
  ],
})
