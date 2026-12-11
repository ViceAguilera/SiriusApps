// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { AstroPWAIntegration } from '@vite-pwa/astro';

// Colores «Noche» (ver src/styles/tokens.css): el manifiesto no puede leer variables CSS.
const NOCHE_BG = '#07090f';

export default defineConfig({
  site: 'https://apps.iamsirius.cl',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    AstroPWAIntegration({
      registerType: 'autoUpdate',
      injectRegister: false, // se registra en src/pwa.ts
      includeAssets: ['favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        id: '/',
        name: 'sirius apps',
        short_name: 'sirius apps',
        description: 'Lanzador de las apps personales de Sirius.',
        lang: 'es-CL',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: NOCHE_BG,
        theme_color: NOCHE_BG,
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      generateSW: {
        // Precachea el shell completo para que el lanzador abra sin red.
        // Íconos, manifiesto e includeAssets los agrega el plugin solo; repetirlos aquí los duplica.
        globPatterns: ['**/*.{html,js,css,woff2}'],
        navigateFallback: '/',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
