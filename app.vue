<script setup lang="ts">
const { readActiveWeek } = useWeeks()
const { init } = useWorkoutProgress()

onMounted(() => {
  readActiveWeek()
  init()
})
</script>

<template>
  <VitePwaManifest />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
