<script setup lang="ts">
const props = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()

const dialog = ref<HTMLDialogElement>()

watch(
  () => props.open,
  (open) => {
    if (open && !dialog.value?.open) dialog.value?.showModal()
    if (!open && dialog.value?.open) dialog.value.close()
  },
)
</script>

<template>
  <dialog
    ref="dialog"
    class="m-auto w-[min(92vw,28rem)] rounded-md border border-line-strong bg-surface p-5 text-ink backdrop:bg-black/60"
    @close="emit('close')"
    @cancel.prevent="emit('close')"
  >
    <h2 class="display text-3xl">{{ title }}</h2>
    <div class="mt-3 text-sm text-muted">
      <slot />
    </div>
    <div class="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
      <slot name="actions" />
      <button class="btn" @click="emit('close')">Cancel</button>
    </div>
  </dialog>
</template>
