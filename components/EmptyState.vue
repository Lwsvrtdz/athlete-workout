<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="border border-dashed border-line-strong p-6 sm:p-10">
    <h2 class="display text-4xl sm:text-5xl">{{ title }}</h2>
    <div class="mt-4 max-w-xl space-y-3 text-muted">
      <slot />
    </div>
  </div>
</template>
