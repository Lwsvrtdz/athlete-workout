<script setup lang="ts">
import type { InstallOffer } from '~/utils/install'

const props = defineProps<{ open: boolean; mode: InstallOffer | null }>()
const emit = defineEmits<{ accept: []; dismiss: [] }>()

const dialog = ref<HTMLDialogElement>()

watch(
  () => props.open,
  async (open) => {
    await nextTick()
    if (open && !dialog.value?.open) dialog.value?.showModal()
    if (!open && dialog.value?.open) dialog.value.close()
  },
  { immediate: true },
)

function onClose() {
  if (props.open) emit('dismiss')
}
</script>

<template>
  <dialog
    v-if="mode"
    ref="dialog"
    class="m-auto w-[min(92vw,28rem)] rounded-md border border-line-strong bg-surface p-5 text-ink backdrop:bg-black/60"
    aria-labelledby="install-title"
    @close="onClose"
    @cancel.prevent="emit('dismiss')"
  >
    <h2 id="install-title" class="display text-3xl">Add to home screen</h2>
    <div class="mt-3 text-sm text-muted">
      <p>
        Add Training Hub Etivac to your home screen. It opens like an app and still works offline. Your logged
        progress stays on this device.
      </p>
      <ol v-if="mode === 'ios'" class="mt-3 list-decimal space-y-1 pl-5">
        <li>Tap the Share button in Safari.</li>
        <li>Choose Add to Home Screen.</li>
        <li>Tap Add.</li>
      </ol>
    </div>
    <div class="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
      <button v-if="mode === 'native'" class="btn btn-primary" type="button" @click="emit('accept')">
        Add to home screen
      </button>
      <button class="btn" type="button" @click="emit('dismiss')">
        {{ mode === 'native' ? 'Not now' : 'Got it' }}
      </button>
    </div>
  </dialog>
</template>
