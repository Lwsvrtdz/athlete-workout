<script setup lang="ts">
import type { Exercise } from '~/types/workout'

const props = defineProps<{
  exercise: Exercise
  inheritedSets?: number
  inheritedRest?: string
}>()

const primary = computed(() =>
  props.exercise.perSet
    ? primaryParts({ ...props.exercise, sets: props.exercise.perSet.length, reps: undefined, weight: undefined })
    : primaryParts(props.exercise, props.inheritedSets),
)
const meta = computed(() => metaParts(props.exercise, props.inheritedRest))
</script>

<template>
  <div v-if="primary.length || meta.length || exercise.original" class="mt-1 space-y-1">
    <p v-if="primary.length" class="display flex flex-wrap gap-x-3 text-2xl normal-case sm:text-3xl">
      <span v-for="part in primary" :key="part.value">{{ part.value }}</span>
    </p>
    <p v-if="meta.length" class="flex flex-wrap gap-x-4 text-sm text-muted">
      <span v-for="part in meta" :key="part.label">
        {{ part.label }} <span class="font-semibold text-ink">{{ part.value }}</span>
      </span>
    </p>
    <p v-if="exercise.original" class="text-sm italic text-muted">“{{ exercise.original }}”</p>
  </div>
</template>
