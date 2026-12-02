<script setup lang="ts">
import type { ProgressBackup } from '~/types/progress'

const { state, exportBackup, replaceAll, mergeIn, reset } = useWorkoutProgress()

const fileInput = ref<HTMLInputElement>()
const error = ref<string | null>(null)
const status = ref<string | null>(null)
const pending = ref<ProgressBackup | null>(null)
const confirmReset = ref(false)

const current = computed(() => summarizeProgress(state.value))
const incoming = computed(() => (pending.value ? summarizeProgress(pending.value.progress) : null))

function download() {
  const backup = exportBackup()
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `training-hub-backup-${backup.exportedAt.slice(0, 10)}.json`
  link.click()
  URL.revokeObjectURL(url)
  error.value = null
  status.value = 'Backup downloaded.'
}

async function onFileChosen(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  status.value = null
  error.value = null
  if (!file) return

  const result = parseBackup(await file.text())
  if (result.ok) pending.value = result.backup
  else error.value = result.error
}

function applyImport(mode: 'merge' | 'replace') {
  if (!pending.value) return
  if (mode === 'merge') mergeIn(pending.value.progress)
  else replaceAll(pending.value.progress)
  pending.value = null
  status.value = mode === 'merge' ? 'Backup merged into your progress.' : 'Progress replaced with the backup.'
}

function confirmedReset() {
  reset()
  confirmReset.value = false
  status.value = 'All progress deleted from this browser.'
}
</script>

<template>
  <section aria-labelledby="backup-heading">
    <h2 id="backup-heading" class="label text-ink">Backup</h2>
    <p class="mt-2 max-w-prose text-sm text-muted">
      Your progress lives only in this browser. Export it to keep a copy or move it to another device.
    </p>

    <div class="mt-3 flex flex-col gap-2 sm:flex-row">
      <button class="btn btn-primary" @click="download">Export progress</button>
      <button class="btn" @click="fileInput?.click()">Import progress</button>
      <button class="btn btn-quiet sm:ml-auto" @click="confirmReset = true">Reset all progress</button>
      <input ref="fileInput" type="file" accept="application/json,.json" class="hidden" @change="onFileChosen" />
    </div>

    <p v-if="error" role="alert" class="mt-3 border border-accent bg-accent/10 p-3 text-sm">{{ error }}</p>
    <p v-else-if="status" role="status" class="mt-3 text-sm font-semibold">{{ status }}</p>

    <ConfirmDialog :open="pending !== null" title="Import progress" @close="pending = null">
      <template v-if="pending && incoming">
        <p>
          This file was exported on {{ formatTimestamp(pending.exportedAt) }} and contains
          {{ incoming.workouts }} {{ incoming.workouts === 1 ? 'workout' : 'workouts' }}
          ({{ incoming.completed }} completed) across {{ incoming.weeks }}
          {{ incoming.weeks === 1 ? 'week' : 'weeks' }}.
        </p>
        <p class="mt-2">
          This browser currently holds {{ current.workouts }} {{ current.workouts === 1 ? 'workout' : 'workouts' }}
          ({{ current.completed }} completed).
        </p>
        <p class="mt-2">
          <strong class="text-ink">Merge</strong> keeps whichever version of each workout was edited most recently.
          <strong class="text-ink">Replace</strong> discards what is in this browser.
        </p>
      </template>
      <template #actions>
        <button class="btn btn-primary" @click="applyImport('merge')">Merge</button>
        <button class="btn" @click="applyImport('replace')">Replace</button>
      </template>
    </ConfirmDialog>

    <ConfirmDialog :open="confirmReset" title="Reset progress" @close="confirmReset = false">
      <p>
        This permanently deletes all logged sets, notes and completed workouts from this browser. Export a
        backup first if you might want them back.
      </p>
      <template #actions>
        <button class="btn btn-primary" @click="confirmedReset">Delete everything</button>
      </template>
    </ConfirmDialog>
  </section>
</template>
