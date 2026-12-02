<script setup lang="ts">
import type { WorkoutBlock } from '~/types/workout'

defineProps<{
  weekNumber: number
  sessionKey: string
  block: WorkoutBlock
}>()
</script>

<template>
  <ExerciseCard
    v-if="block.kind === 'exercise'"
    :week-number="weekNumber"
    :session-key="sessionKey"
    :exercise="block"
  />
  <GroupCard
    v-else-if="block.kind === 'group'"
    :week-number="weekNumber"
    :session-key="sessionKey"
    :group="block"
  />
  <p v-else class="whitespace-pre-line py-3 text-sm">{{ block.text }}</p>
</template>
