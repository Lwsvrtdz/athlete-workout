<script setup lang="ts">
const props = defineProps<{ ratio: number; label: string }>()

const percent = computed(() => Math.round(Math.min(1, Math.max(0, props.ratio)) * 100))
</script>

<template>
  <div
    class="h-1.5 w-full bg-raised"
    role="progressbar"
    :aria-label="label"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="percent"
  >
    <div class="h-full bg-accent" :style="{ width: `${percent}%` }" />
  </div>
</template>
