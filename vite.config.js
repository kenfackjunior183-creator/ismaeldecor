import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const base = '/ismaeldecor/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Ismaël Décor',
        short_name: 'Ismaël Décor',
        description: 'Vitrerie, plâtrerie et décoration à Yaoundé',
        lang: 'fr',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#f8f7f3',
        theme_color: '#1c3932',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,webp}'],
        globIgnores: ['photos/**'],
        // Les photos sont mises en cache au fur et à mesure de leur consultation
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith(`${base}photos/`),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'photos', expiration: { maxEntries: 80 } },
          },
        ],
      },
    }),
  ],
})
