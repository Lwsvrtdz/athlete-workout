<script setup lang="ts">
const { readActiveWeek } = useWeeks()
const { init } = useWorkoutProgress()

onMounted(() => {
  readActiveWeek()
  init()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
