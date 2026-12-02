<script setup lang="ts">
import type { TrainingWeek, Workout } from '~/types/workout'

const props = defineProps<{ week: TrainingWeek; workout: Workout; session: number }>()

const { workoutProgress, setWorkoutCompleted, updateWorkout } = useWorkoutProgress()

const key = computed(() => buildSessionKey(props.workout.id, props.session))
const progress = computed(() => workoutProgress(props.week.number, key.value))
const units = computed(() => workoutUnits(props.workout, progress.value))
const isCompleted = computed(() => progress.value?.completed === true)

const sections = computed(() =>
  WORKOUT_SECTIONS.map((section) => ({
    ...section,
    blocks: sectionBlocks(props.workout, section.key),
  })).filter((section) => section.blocks.length > 0),
)
</script>

<template>
  <article>
    <header class="border-b border-line-strong pb-4">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span v-if="workout.day" class="label text-accent">{{ workout.day }}</span>
        <span v-if="workout.category" class="label">{{ CATEGORY_LABELS[workout.category] }}</span>
        <span v-if="sessionsFor(workout) > 1" class="label">Session {{ session }} of {{ sessionsFor(workout) }}</span>
        <StatusTag :status="workoutStatus(workout, progress)" />
      </p>
      <h2 class="display mt-1 text-5xl sm:text-6xl">{{ workout.name }}</h2>
      <p v-if="workout.instructions" class="mt-3 max-w-prose whitespace-pre-line">{{ workout.instructions }}</p>
      <div v-if="workout.coachNotes" class="mt-3 max-w-prose border-l-2 border-accent pl-3">
        <p class="label">Coach notes</p>
        <p class="mt-1 whitespace-pre-line text-sm">{{ workout.coachNotes }}</p>
      </div>
    </header>

    <WarmupRoutine />

    <section v-for="section in sections" :key="section.key" class="mt-6">
      <h3 class="label border-b border-line pb-2 text-ink">{{ section.label }}</h3>
      <div class="divide-y divide-line">
        <BlockView
          v-for="block in section.blocks"
          :key="block.id"
          :week-number="week.number"
          :session-key="key"
          :block="block"
        />
      </div>
    </section>

    <section class="mt-8 border-t border-line-strong pt-4" aria-labelledby="session-log">
      <h3 id="session-log" class="label text-ink">Session log</h3>

      <fieldset class="mt-3">
        <legend class="label mb-1">RPE</legend>
        <div class="grid grid-cols-5 gap-2 sm:grid-cols-10">
          <button
            v-for="value in 10"
            :key="value"
            type="button"
            class="min-h-11 rounded-md border text-sm font-semibold transition-colors"
            :class="progress?.rpe === value ? 'border-accent bg-accent text-accent-ink' : 'border-line hover:bg-raised'"
            :aria-pressed="progress?.rpe === value"
            @click="updateWorkout(week.number, key, { rpe: progress?.rpe === value ? null : value })"
          >
            {{ value }}
          </button>
        </div>
      </fieldset>

      <label class="mt-3 block">
        <span class="label">Personal notes</span>
        <textarea
          class="field mt-1 min-h-24 py-2"
          rows="3"
          placeholder="How did it feel?"
          :value="progress?.notes ?? ''"
          @input="updateWorkout(week.number, key, { notes: ($event.target as HTMLTextAreaElement).value })"
        />
      </label>
    </section>

    <div
      class="sticky bottom-0 z-10 -mx-4 mt-8 flex items-center gap-4 border-t border-line-strong bg-bg px-4 py-3"
    >
      <div class="min-w-0 flex-1">
        <p class="text-sm font-semibold">{{ units.done }} / {{ units.total }} logged</p>
        <ProgressBar class="mt-1.5" :ratio="units.ratio" label="Workout progress" />
      </div>
      <button
        type="button"
        class="btn"
        :class="isCompleted ? '' : 'btn-primary'"
        :aria-pressed="isCompleted"
        @click="setWorkoutCompleted(week.number, key, !isCompleted)"
      >
        {{ isCompleted ? 'Completed · Undo' : 'Complete workout' }}
      </button>
    </div>
  </article>
</template>
