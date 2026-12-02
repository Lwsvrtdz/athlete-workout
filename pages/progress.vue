<script setup lang="ts">
useHead({ title: 'Progress · Training Hub Etivac' })

const { weeks } = useWeeks()
const { state } = useWorkoutProgress()

const totals = computed(() => progressTotals(weeks, state.value))
const history = computed(() => buildExerciseHistory(weeks, state.value))

const search = ref('')
const filteredHistory = computed(() => {
  const needle = search.value.trim().toLowerCase()
  return needle ? history.value.filter((item) => item.key.includes(needle)) : history.value
})

const notes = computed(() =>
  weeks
    .flatMap((week) =>
      week.workouts.flatMap((workout) =>
        workoutSessions(workout).flatMap((session) => {
          const progress = sessionProgress(state.value, week.number, workout, session)
          return progress?.notes ? [{ week, workout, session, progress, notes: progress.notes }] : []
        }),
      ),
    )
    .sort((a, b) => b.progress.updatedAt.localeCompare(a.progress.updatedAt)),
)

function formatSet(set: { reps: number | null; weight: number | null }) {
  if (set.reps != null && set.weight != null) return `${set.reps} × ${set.weight}`
  if (set.weight != null) return `${set.weight}`
  return `${set.reps} reps`
}
</script>

<template>
  <div>
    <p class="label">Your data, this browser</p>
    <h1 class="display mt-1 text-6xl sm:text-7xl">Progress</h1>

    <dl class="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
      <div class="bg-bg p-4">
        <dt class="label">Workouts completed</dt>
        <dd class="display mt-2 text-5xl">
          {{ totals.completedWorkouts }}<span class="text-2xl text-muted"> / {{ totals.totalWorkouts }}</span>
        </dd>
      </div>
      <div class="bg-bg p-4">
        <dt class="label">Weeks completed</dt>
        <dd class="display mt-2 text-5xl">
          {{ totals.completedWeeks }}<span class="text-2xl text-muted"> / {{ totals.totalWeeks }}</span>
        </dd>
      </div>
      <div class="col-span-2 bg-bg p-4">
        <dt class="label">Weeks trained</dt>
        <dd class="display mt-2 text-5xl">
          {{ totals.recentActiveWeeks }}<span class="text-2xl text-muted"> / {{ totals.recentWeeks }}</span>
        </dd>
        <p class="mt-1 text-xs text-muted">
          Weeks with a completed workout, out of the last {{ totals.recentWeeks }}
          {{ totals.recentWeeks === 1 ? 'week' : 'weeks' }} in total.
        </p>
      </div>
    </dl>

    <div class="mt-10 grid gap-10 lg:grid-cols-2">
      <section aria-labelledby="history-heading">
        <h2 id="history-heading" class="label text-ink">Exercise history</h2>
        <template v-if="history.length">
          <label class="sr-only" for="history-search">Search exercises</label>
          <input id="history-search" v-model="search" class="field mt-2" type="search" placeholder="Search exercises" />
          <ul class="mt-2 border-t border-line-strong">
            <li v-for="item in filteredHistory" :key="item.key" class="border-b border-line">
              <details>
                <summary class="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-1 py-2">
                  <span class="font-semibold">{{ item.name }}</span>
                  <span class="text-xs text-muted">
                    {{ item.entries.length }} {{ item.entries.length === 1 ? 'session' : 'sessions' }}
                    <template v-if="item.bestWeight !== null"> · best {{ item.bestWeight }}</template>
                  </span>
                </summary>
                <ul class="pb-3 pl-1 text-sm">
                  <li v-for="entry in item.entries" :key="`${entry.weekNumber}-${entry.workoutId}-${entry.session}`" class="py-1.5">
                    <NuxtLink
                      :to="{ path: `/weeks/${entry.weekNumber}`, query: { workout: entry.workoutId, session: entry.session } }"
                      class="font-semibold underline"
                    >
                      Week {{ entry.weekNumber }} · Session {{ entry.session }}
                    </NuxtLink>
                    <span class="text-muted"> · {{ formatTimestamp(entry.date) }}</span>
                    <span class="mt-0.5 block">{{ entry.sets.map(formatSet).join('  ·  ') }}</span>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
          <p v-if="!filteredHistory.length" class="mt-3 text-sm text-muted">No exercise matches.</p>
        </template>
        <p v-else class="mt-2 border-t border-line-strong pt-3 text-sm text-muted">
          Log reps or weight on a completed set and your history for that exercise builds up here.
        </p>
      </section>

      <section aria-labelledby="notes-heading">
        <h2 id="notes-heading" class="label text-ink">Personal notes</h2>
        <ul v-if="notes.length" class="mt-2 border-t border-line-strong">
          <li v-for="entry in notes" :key="`${entry.week.number}-${entry.workout.id}-${entry.session}`" class="border-b border-line py-3">
            <NuxtLink
              :to="{ path: `/weeks/${entry.week.number}`, query: { workout: entry.workout.id, session: entry.session } }"
              class="text-sm font-semibold underline"
            >
              Week {{ entry.week.number }} · {{ entry.workout.name }} · Session {{ entry.session }}
            </NuxtLink>
            <p class="mt-1 whitespace-pre-line text-sm">{{ entry.notes }}</p>
          </li>
        </ul>
        <p v-else class="mt-2 border-t border-line-strong pt-3 text-sm text-muted">
          Notes you add to a workout's session log are collected here.
        </p>
      </section>
    </div>

    <BackupPanel class="mt-12 block border-t border-line-strong pt-6" />
  </div>
</template>
