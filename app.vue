<script setup lang="ts">
const { setToday, readActiveWeek } = useWeeks()
const { init } = useWorkoutProgress()

onMounted(() => {
  setToday()
  readActiveWeek()
  init()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
