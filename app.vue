<script setup lang="ts">
const { setToday } = useWeeks()
const { init } = useWorkoutProgress()

onMounted(() => {
  setToday()
  init()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
