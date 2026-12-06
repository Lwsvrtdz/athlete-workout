<script setup lang="ts">
const props = defineProps<{ url: string; title: string }>()

const youtube = computed(() => parseYouTube(props.url))
const direct = computed(() => !youtube.value && isDirectVideo(props.url))
const playing = ref(false)
</script>

<template>
  <div class="mt-2">
    <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
      <button
        v-if="youtube || direct"
        type="button"
        class="inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong px-3 text-sm font-semibold hover:bg-raised"
        :aria-expanded="playing"
        @click="playing = !playing"
      >
        <svg viewBox="0 0 20 20" class="size-4 text-accent" fill="currentColor" aria-hidden="true">
          <path v-if="!playing" d="M5 3.5v13l11-6.5z" />
          <path v-else d="M5 4h4v12H5zM11 4h4v12h-4z" />
        </svg>
        {{ playing ? 'Hide video' : 'Play video' }}
      </button>
      <a
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-muted underline underline-offset-2 hover:text-ink"
      >
        {{ youtube || direct ? 'Open separately' : 'Watch video' }} <span aria-hidden="true">↗</span>
        <span class="sr-only">(opens in a new tab)</span>
      </a>
    </div>

    <div
      v-if="youtube && playing"
      class="mt-2 w-full overflow-hidden bg-black"
      :class="youtube.vertical ? 'mx-auto aspect-[9/16] max-h-[75vh] max-w-sm' : 'aspect-video'"
    >
      <iframe
        class="size-full"
        :src="youTubeEmbedUrl(youtube.id)"
        :title="`${title} video`"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      />
    </div>

    <div v-else-if="direct && playing" class="mt-2 mx-auto w-full max-w-sm overflow-hidden bg-black">
      <video class="max-h-[75vh] w-full" :src="url" :aria-label="`${title} video`" controls playsinline />
    </div>
  </div>
</template>
