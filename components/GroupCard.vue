<script setup lang="ts">
import type { ExerciseGroup } from '~/types/workout'

const props = defineProps<{
  weekNumber: number
  sessionKey: string
  group: ExerciseGroup
}>()

const { exerciseProgress, updateExercise, updateSet, setAllSets } = useWorkoutProgress()

const showTitle = computed(
  () => props.group.title && props.group.title.toLowerCase() !== FORMAT_LABELS[props.group.format].toLowerCase(),
)
const isSuperset = computed(() => props.group.format === 'superset')
const progress = computed(() => exerciseProgress(props.weekNumber, props.sessionKey, props.group.id))
const setCount = computed(() => props.group.rounds ?? 1)
const allDone = computed(() =>
  Array.from({ length: setCount.value }, (_, index) => progress.value?.sets[index]?.completed).every(Boolean),
)

const details = computed(() => {
  const parts: string[] = []
  if (props.group.sets !== undefined) parts.push(`${props.group.sets} sets`)
  if (props.group.rounds !== undefined) parts.push(`${props.group.rounds} ${props.group.rounds === 1 ? 'set' : 'sets'}`)
  if (props.group.duration) parts.push(props.group.duration)
  if (props.group.rest) parts.push(`Rest ${props.group.rest}`)
  return parts
})
</script>

<template>
  <section class="my-3 border-l-4 border-accent bg-surface pl-4 pr-3" :aria-label="group.title ?? group.format">
    <header class="pt-4">
      <p class="flex flex-wrap items-baseline gap-x-3">
        <span class="display text-2xl text-accent">{{ FORMAT_LABELS[group.format] }}</span>
        <span v-if="showTitle" class="text-base font-semibold">{{ group.title }}</span>
      </p>
      <p v-if="details.length" class="mt-1 text-sm font-semibold">{{ details.join(' · ') }}</p>
      <p v-if="group.instructions" class="mt-1 whitespace-pre-line text-sm">{{ group.instructions }}</p>
    </header>

    <div v-if="isSuperset" class="divide-y divide-line">
      <ExerciseCard
        v-for="item in group.items"
        :key="item.id"
        :week-number="weekNumber"
        :session-key="sessionKey"
        :exercise="item"
        :group="group"
      />
    </div>

    <template v-else>
      <ul class="mt-2 divide-y divide-line">
        <li v-for="item in group.items" :key="item.id" class="py-3">
          <p class="font-semibold">{{ item.name }}</p>
          <PrescriptionSummary :exercise="item" />
          <p v-if="item.instructions" class="mt-1 whitespace-pre-line text-sm">{{ item.instructions }}</p>
          <VideoPlayer v-if="item.videoUrl" :url="item.videoUrl" :title="item.name" />
        </li>
      </ul>

      <div class="py-4">
        <div class="mb-1 flex items-center justify-between">
          <p class="label">Your {{ setCount === 1 ? 'set' : 'sets' }}</p>
          <button
            type="button"
            class="min-h-9 px-1 text-xs font-semibold text-muted underline hover:text-ink"
            @click="setAllSets(weekNumber, sessionKey, group.id, setCount, !allDone)"
          >
            {{ allDone ? 'Clear all' : 'Complete all sets' }}
          </button>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="set in setCount"
            :key="set"
            type="button"
            class="flex min-h-11 min-w-20 items-center justify-center gap-1.5 rounded-md border px-3 text-sm font-semibold transition-colors"
            :class="
              progress?.sets[set - 1]?.completed
                ? 'border-accent bg-accent text-accent-ink'
                : 'border-line-strong hover:bg-raised'
            "
            :aria-pressed="progress?.sets[set - 1]?.completed === true"
            @click="updateSet(weekNumber, sessionKey, group.id, set - 1, { completed: !progress?.sets[set - 1]?.completed })"
          >
            <svg
              v-if="progress?.sets[set - 1]?.completed"
              viewBox="0 0 20 20"
              class="size-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              aria-hidden="true"
            >
              <path d="M4 10.5l4 4 8-9" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Set {{ set }}
          </button>
        </div>
        <label class="mt-3 block">
          <span class="label">Score or note (optional)</span>
          <input
            class="field mt-1"
            type="text"
            placeholder="e.g. total reps or time"
            :value="progress?.result ?? ''"
            @input="updateExercise(weekNumber, sessionKey, group.id, { result: ($event.target as HTMLInputElement).value })"
          />
        </label>
      </div>
    </template>
  </section>
</template>
