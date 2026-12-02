<script setup lang="ts">
defineProps<{ checked: boolean; label: string }>()
const emit = defineEmits<{ toggle: [] }>()
</script>

<template>
  <button
    type="button"
    role="checkbox"
    :aria-checked="checked"
    :aria-label="label"
    class="flex size-11 shrink-0 items-center justify-center rounded-md border transition-colors"
    :class="checked ? 'border-accent bg-accent text-accent-ink' : 'border-line-strong text-transparent hover:bg-raised'"
    @click="emit('toggle')"
  >
    <svg viewBox="0 0 20 20" class="size-5" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>
