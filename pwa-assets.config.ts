import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// The icon artwork already fills its own dark background and sits inside the maskable safe zone,
// so no extra padding is added.
const background = '#0e0e0e'

export default defineConfig({
  preset: {
    ...minimal2023Preset,
    transparent: { ...minimal2023Preset.transparent, padding: 0 },
    maskable: { ...minimal2023Preset.maskable, padding: 0, resizeOptions: { background } },
    apple: { ...minimal2023Preset.apple, padding: 0, resizeOptions: { background } },
  },
  images: ['public/icon.svg'],
})
