import { readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'

const weekRoutes = readdirSync('./data/workouts')
  .map((file) => /^week-(\d+(?:\.\d)?)\.ts$/.exec(file))
  .filter((match): match is RegExpExecArray => match !== null)
  .map((match) => `/weeks/${Number(match[1])}`)

const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '')
const description = 'Weekly training plan and personal progress log.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@vite-pwa/nuxt'],
  css: [
    '@fontsource-variable/inter',
    '@fontsource/barlow-condensed/600.css',
    '@fontsource/barlow-condensed/700.css',
    '~/assets/css/main.css',
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    strict: true,
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Training Hub Etivac',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'author', content: 'Louise Ishmael Virtudazo' },
        { name: 'theme-color', content: '#f4f3ef', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0e0e0e', media: '(prefers-color-scheme: dark)' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-title', content: 'Etivac' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { property: 'og:site_name', content: 'Training Hub Etivac' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Training Hub Etivac' },
        { property: 'og:description', content: description },
        ...(siteUrl
          ? [
              { property: 'og:image', content: `${siteUrl}/og-image.png` },
              { property: 'og:image:width', content: '1200' },
              { property: 'og:image:height', content: '630' },
              { property: 'og:image:alt', content: 'Training Hub Etivac' },
            ]
          : []),
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon-180x180.png' },
      ],
    },
  },
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      id: '/',
      name: 'Training Hub Etivac',
      short_name: 'Etivac',
      description: 'Weekly training plan and personal progress log.',
      lang: 'en',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      theme_color: '#0e0e0e',
      background_color: '#0e0e0e',
      categories: ['health', 'fitness', 'sports'],
      icons: [
        { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
        { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,json,svg,png,ico,woff,woff2}'],
      // Requesting /404 or /200 answers with an error status, which would make the whole precache fail.
      globIgnores: ['**/200.html', '**/404.html'],
      cleanupOutdatedCaches: true,
    },
    client: { installPrompt: false },
    devOptions: { enabled: false },
  },
  nitro: {
    prerender: {
      routes: ['/', '/weeks', '/progress', ...weekRoutes],
      crawlLinks: true,
    },
  },
})
