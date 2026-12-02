<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <NuxtLayout>
    <div class="py-16">
      <p class="label">{{ error.statusCode }}</p>
      <h1 class="display mt-2 text-6xl">
        {{ error.statusCode === 404 ? 'Not found' : 'Something went wrong' }}
      </h1>
      <p class="mt-4 max-w-md text-muted">
        {{ error.statusCode === 404 ? 'That page or training week does not exist.' : error.message }}
      </p>
      <div class="mt-6 flex gap-3">
        <button class="btn btn-primary" @click="clearError({ redirect: '/' })">Dashboard</button>
        <button class="btn" @click="clearError({ redirect: '/weeks' })">Archive</button>
      </div>
    </div>
  </NuxtLayout>
</template>
