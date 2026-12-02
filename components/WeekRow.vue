<script setup lang="ts">
import type { TrainingWeek } from '~/types/workout'

const props = defineProps<{ week: TrainingWeek; isCurrent: boolean }>()

const { state } = useWorkoutProgress()
const summary = computed(() => weekSummary(props.week, state.value))
const dateRange = computed(() => formatDateRange(props.week.startDate, props.week.endDate))
</script>

<template>
  <NuxtLink
    :to="`/weeks/${week.number}`"
    class="grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-3 border-b border-line px-1 py-3 transition-colors hover:bg-raised sm:grid-cols-[6rem_1fr_12rem]"
  >
    <span class="display text-4xl sm:text-5xl" :class="isCurrent ? 'text-accent' : ''">
      <span class="sr-only">Week </span>{{ week.number }}
    </span>
    <span class="min-w-0">
      <span class="block truncate font-semibold">
        {{ week.workouts.map((workout) => workout.name).join(' · ') }}
      </span>
      <span class="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted">
        <span v-if="dateRange">{{ dateRange }}</span>
        <span>{{ week.workouts.length }} {{ week.workouts.length === 1 ? 'workout' : 'workouts' }} · {{ summary.total }} sessions</span>
        <span v-if="isCurrent" class="font-bold uppercase tracking-wider text-accent">Your week</span>
      </span>
    </span>
    <span class="w-20 text-right sm:w-auto sm:text-left">
      <span class="block text-xs font-semibold">
        <template v-if="summary.isComplete">Completed</template>
        <template v-else>{{ summary.completed }} / {{ summary.total }}</template>
      </span>
      <ProgressBar class="mt-1.5" :ratio="summary.ratio" label="Week completion" />
    </span>
  </NuxtLink>
</template>
