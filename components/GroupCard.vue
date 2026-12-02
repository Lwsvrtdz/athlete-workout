<script setup lang="ts">
import type { ExerciseGroup } from '~/types/workout'

const props = defineProps<{
  weekNumber: number
  sessionKey: string
  group: ExerciseGroup
}>()

const { exerciseProgress, updateExercise, updateSet } = useWorkoutProgress()

const showTitle = computed(
  () => props.group.title && props.group.title.toLowerCase() !== FORMAT_LABELS[props.group.format].toLowerCase(),
)
const isSuperset = computed(() => props.group.format === 'superset')
const progress = computed(() => exerciseProgress(props.weekNumber, props.sessionKey, props.group.id))
const rounds = computed(() => props.group.rounds ?? 0)

const details = computed(() => {
  const parts: string[] = []
  if (props.group.sets !== undefined) parts.push(`${props.group.sets} sets`)
  if (props.group.rounds !== undefined) parts.push(`${props.group.rounds} rounds`)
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
        <p class="label mb-1">Your result</p>
        <div class="flex flex-wrap items-center gap-2">
          <template v-if="rounds > 0">
            <CheckButton
              v-for="round in rounds"
              :key="round"
              :checked="progress?.sets[round - 1]?.completed === true"
              :label="`Round ${round} completed`"
              @toggle="
                updateSet(weekNumber, sessionKey, group.id, round - 1, {
                  completed: !progress?.sets[round - 1]?.completed,
                })
              "
            />
          </template>
          <CheckButton
            v-else
            :checked="progress?.completed === true"
            :label="`${group.title ?? FORMAT_LABELS[group.format]} completed`"
            @toggle="updateExercise(weekNumber, sessionKey, group.id, { completed: !progress?.completed })"
          />
          <input
            class="field min-w-40 flex-1"
            type="text"
            aria-label="Result"
            placeholder="Result, e.g. rounds or time"
            :value="progress?.result ?? ''"
            @input="updateExercise(weekNumber, sessionKey, group.id, { result: ($event.target as HTMLInputElement).value })"
          />
        </div>
        <p v-if="rounds > 0" class="mt-1 text-xs text-muted">Tap a box for each completed round.</p>
      </div>
    </template>
  </section>
</template>
