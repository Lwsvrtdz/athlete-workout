<script setup lang="ts">
import type { WorkoutStatus } from '~/types/progress'

defineProps<{ status: WorkoutStatus }>()
</script>

<template>
  <span
    v-if="status === 'completed'"
    class="inline-block bg-accent px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent-ink"
  >
    Done
  </span>
  <span
    v-else-if="status === 'in-progress'"
    class="inline-block border border-accent px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent"
  >
    In progress
  </span>
</template>
