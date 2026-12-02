<script setup lang="ts">
import { warmups } from '~/data/warmups'

const hasContent = warmups.some((drill) => drill.name || drill.videoUrl || drill.instructions)
</script>

<template>
  <details class="mt-4 border border-line bg-surface">
    <summary class="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-3">
      <span class="label text-ink">Warm-up A–J</span>
      <span class="text-xs text-muted">Before every workout</span>
    </summary>
    <p v-if="!hasContent" class="border-t border-line px-3 py-3 text-sm text-muted">
      Warm-up videos have not been added yet.
    </p>
    <ol class="divide-y divide-line border-t border-line">
      <li v-for="drill in warmups" :key="drill.id" class="flex items-start gap-3 px-3 py-2.5">
        <span class="display w-6 shrink-0 text-2xl text-accent">{{ drill.id }}</span>
        <div class="min-w-0 flex-1">
          <p v-if="drill.name" class="font-semibold">{{ drill.name }}</p>
          <p v-if="drill.instructions" class="whitespace-pre-line text-sm">{{ drill.instructions }}</p>
          <VideoPlayer v-if="drill.videoUrl" :url="drill.videoUrl" :title="drill.name ?? `Warm-up ${drill.id}`" />
          <p v-if="!drill.name && !drill.instructions && !drill.videoUrl" class="py-1 text-sm text-muted">—</p>
        </div>
      </li>
    </ol>
  </details>
</template>
