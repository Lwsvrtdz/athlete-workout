import { readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'

const weekRoutes = readdirSync('./data/workouts')
  .map((file) => /^week-(\d+)\.ts$/.exec(file))
  .filter((match): match is RegExpExecArray => match !== null)
  .map((match) => `/weeks/${Number(match[1])}`)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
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
      title: 'Training Hub',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Weekly training plan and personal progress log.' },
        { name: 'author', content: 'Louise Ishmael Virtudazo' },
        { name: 'theme-color', content: '#0e0e0e' },
      ],
    },
  },
  nitro: {
    prerender: {
      routes: ['/', '/weeks', '/progress', ...weekRoutes],
      crawlLinks: true,
    },
  },
})
