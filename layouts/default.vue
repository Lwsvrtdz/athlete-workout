<script setup lang="ts">
const { notice } = useWorkoutProgress()
const route = useRoute()
const { open: installOpen, mode: installMode, accept: acceptInstall, dismiss: dismissInstall } = useInstallPrompt()

const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/weeks', label: 'Weeks' },
  { to: '/progress', label: 'Progress' },
]
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <header class="sticky top-0 z-20 border-b border-line bg-bg/95">
      <div class="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <NuxtLink to="/" class="display text-2xl" aria-label="Training Hub Etivac home">
          Training<span class="text-accent">Hub Etivac</span>
        </NuxtLink>
        <nav aria-label="Main" class="flex h-full items-stretch gap-1">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="flex items-center border-b-2 px-2.5 text-sm font-semibold hover:text-ink sm:px-3"
            :class="isActive(link.to) ? 'border-accent text-ink' : 'border-transparent text-muted'"
            :aria-current="isActive(link.to) ? 'page' : undefined"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>
    </header>

    <p
      v-if="notice"
      role="alert"
      class="border-b border-accent bg-accent/10 px-4 py-2 text-center text-sm"
    >
      {{ notice }}
      <button class="ml-2 font-semibold underline" @click="notice = null">Dismiss</button>
    </p>

    <main class="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-6 sm:pt-10">
      <slot />
    </main>

    <InstallPrompt :open="installOpen" :mode="installMode" @accept="acceptInstall" @dismiss="dismissInstall" />

    <footer class="border-t border-line">
      <p class="mx-auto max-w-5xl px-4 py-6 text-sm text-muted">
        Built by
        <a
          href="https://lws-portfolio.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold underline underline-offset-2 hover:text-ink"
        >
          Louise Ishmael Virtudazo<span class="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </footer>
  </div>
</template>
