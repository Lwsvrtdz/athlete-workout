<script setup lang="ts">
import type { Exercise, ExerciseGroup } from '~/types/workout'

const props = defineProps<{
  weekNumber: number
  sessionKey: string
  exercise: Exercise
  group?: ExerciseGroup
}>()

const { exerciseProgress, updateExercise } = useWorkoutProgress()

const setCount = computed(() => setCountFor(props.exercise, props.group))
const progress = computed(() => exerciseProgress(props.weekNumber, props.sessionKey, props.exercise.id))
</script>

<template>
  <article class="py-4">
    <h4 class="text-base font-semibold sm:text-lg">{{ exercise.name }}</h4>
    <PrescriptionSummary :exercise="exercise" :inherited-sets="group?.sets" :inherited-rest="group?.rest" />
    <p v-if="exercise.instructions" class="mt-2 whitespace-pre-line text-sm">{{ exercise.instructions }}</p>
    <VideoPlayer v-if="exercise.videoUrl" :url="exercise.videoUrl" :title="exercise.name" />
    <VideoPlayer v-if="exercise.secondVideoUrl" :url="exercise.secondVideoUrl" :title="exercise.name" />

    <SetTracker
      v-if="setCount > 0"
      :week-number="weekNumber"
      :session-key="sessionKey"
      :exercise="exercise"
      :set-count="setCount"
    />

    <div v-else class="mt-3 flex flex-wrap items-end gap-2">
      <CheckButton
        :checked="progress?.completed === true"
        :label="`${exercise.name} completed`"
        @toggle="updateExercise(weekNumber, sessionKey, exercise.id, { completed: !progress?.completed })"
      />
      <label v-if="exercise.distance" class="min-w-32 flex-1">
        <span class="label">Actual distance</span>
        <input
          class="field mt-1"
          type="text"
          :placeholder="exercise.distance"
          :value="progress?.actualDistance ?? ''"
          @input="updateExercise(weekNumber, sessionKey, exercise.id, { actualDistance: ($event.target as HTMLInputElement).value })"
        />
      </label>
      <label v-if="exercise.duration" class="min-w-32 flex-1">
        <span class="label">Actual duration</span>
        <input
          class="field mt-1"
          type="text"
          :placeholder="exercise.duration"
          :value="progress?.actualDuration ?? ''"
          @input="updateExercise(weekNumber, sessionKey, exercise.id, { actualDuration: ($event.target as HTMLInputElement).value })"
        />
      </label>
    </div>
  </article>
</template>
