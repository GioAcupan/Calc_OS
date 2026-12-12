import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'protect-private-pairing-file',
      apply: 'serve',
      configResolved(config) {
        config.server.fs.deny.push('**/.calcos-private/**')
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['mark.svg'],
      manifest: {
        name: 'CalcOS · Calculus II',
        short_name: 'CalcOS',
        description: 'A personal Calculus II course and competition trainer.',
        theme_color: '#080e19',
        background_color: '#080e19',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [192, 512].map((n) => ({ src: '/app-' + n + '.png', type: 'image/png', sizes: n + 'x' + n })),
      },
      workbox: { globPatterns: ['**/*.{html,js,css,woff2,svg,png}'], cleanupOutdatedCaches: true },
    }),
  ],
})
