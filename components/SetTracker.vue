<script setup lang="ts">
import type { Exercise } from '~/types/workout'

const props = defineProps<{
  weekNumber: number
  sessionKey: string
  exercise: Exercise
  setCount: number
}>()

const { exerciseProgress, updateSet, setAllSets } = useWorkoutProgress()

const progress = computed(() => exerciseProgress(props.weekNumber, props.sessionKey, props.exercise.id))

const rows = computed(() =>
  Array.from({ length: props.setCount }, (_, index) => {
    const target = props.exercise.perSet?.[index] ?? props.exercise
    return {
      index,
      set: progress.value?.sets[index],
      targetText: props.exercise.perSet ? describeSet(props.exercise.perSet[index]!) : '',
      repsHint: parseExactNumber(target.reps),
      weightHint: parseExactNumber(target.weight),
    }
  }),
)

const allDone = computed(() => rows.value.every((row) => row.set?.completed))

const unit = computed(
  () =>
    weightUnit(props.exercise.weight) ??
    props.exercise.perSet?.map((set) => weightUnit(set.weight)).find(Boolean) ??
    null,
)

function toNumber(event: Event) {
  const value = (event.target as HTMLInputElement).value
  return value === '' ? null : Number(value)
}

function toggleSet(row: (typeof rows.value)[number]) {
  const completing = !row.set?.completed
  updateSet(props.weekNumber, props.sessionKey, props.exercise.id, row.index, {
    completed: completing,
    ...(completing && row.set?.reps == null && row.repsHint !== null ? { reps: row.repsHint } : {}),
    ...(completing && row.set?.weight == null && row.weightHint !== null ? { weight: row.weightHint } : {}),
  })
}
</script>

<template>
  <div class="mt-3">
    <div class="mb-1 flex items-center justify-between">
      <p class="label">Your sets</p>
      <button
        type="button"
        class="min-h-9 px-1 text-xs font-semibold text-muted underline hover:text-ink"
        @click="setAllSets(weekNumber, sessionKey, exercise.id, setCount, !allDone)"
      >
        {{ allDone ? 'Clear all' : 'Complete all sets' }}
      </button>
    </div>

    <div class="grid grid-cols-[1.75rem_1fr_1fr_2.75rem] items-center gap-x-2 gap-y-2">
      <span class="label">Set</span>
      <span class="label">Reps</span>
      <span class="label">Weight{{ unit ? ` (${unit})` : '' }}</span>
      <span />

      <template v-for="row in rows" :key="row.index">
        <span class="text-sm font-semibold text-muted">{{ row.index + 1 }}</span>
        <input
          class="field"
          type="number"
          inputmode="numeric"
          min="0"
          :aria-label="`Set ${row.index + 1} reps`"
          :placeholder="row.repsHint?.toString() ?? ''"
          :value="row.set?.reps ?? ''"
          @input="updateSet(weekNumber, sessionKey, exercise.id, row.index, { reps: toNumber($event) })"
        />
        <input
          class="field"
          type="number"
          inputmode="decimal"
          min="0"
          step="0.5"
          :aria-label="`Set ${row.index + 1} weight`"
          :placeholder="row.weightHint?.toString() ?? ''"
          :value="row.set?.weight ?? ''"
          @input="updateSet(weekNumber, sessionKey, exercise.id, row.index, { weight: toNumber($event) })"
        />
        <CheckButton
          :checked="row.set?.completed === true"
          :label="`Set ${row.index + 1} completed`"
          @toggle="toggleSet(row)"
        />
        <p v-if="row.targetText" class="col-span-4 -mt-1 text-xs text-muted">
          Prescribed: {{ row.targetText }}
        </p>
      </template>
    </div>
  </div>
</template>
