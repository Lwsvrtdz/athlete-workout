<script setup lang="ts">
definePageMeta({ key: (route) => String(route.params.week) })

const route = useRoute()
const router = useRouter()
const { weeks, getWeek, currentWeek, setActiveWeek } = useWeeks()
const { state } = useWorkoutProgress()

const week = getWeek(Number(route.params.week))
if (!week) {
  throw createError({ statusCode: 404, statusMessage: 'Week not found', fatal: true })
}

const title = `Week ${week.number} · Training Hub Etivac`
useSeoMeta({ title, ogTitle: title })

const index = weeks.findIndex((item) => item.number === week.number)
const previous = weeks[index - 1]
const next = weeks[index + 1]

const selectedId = computed(
  () => week.workouts.find((workout) => workout.id === route.query.workout)?.id ?? week.workouts[0]!.id,
)
const selected = computed(() => week.workouts.find((workout) => workout.id === selectedId.value)!)

const selectedSession = computed(() => {
  const requested = Number(route.query.session)
  return Number.isInteger(requested) && requested >= 1 && requested <= sessionsFor(selected.value) ? requested : 1
})

const counts = computed(
  () => new Map(week.workouts.map((workout) => [workout.id, workoutSummary(week, workout, state.value)])),
)
const summary = computed(() => weekSummary(week, state.value))
const dateRange = formatDateRange(week.startDate, week.endDate)

function select(id: string, session = 1) {
  router.replace({ query: { workout: id, session }, hash: '' })
}
</script>

<template>
  <div>
    <nav class="flex items-center justify-between text-sm font-semibold" aria-label="Weeks">
      <NuxtLink to="/weeks" class="min-h-11 content-center text-muted hover:text-ink">← All weeks</NuxtLink>
      <div class="flex gap-4">
        <NuxtLink v-if="previous" :to="`/weeks/${previous.number}`" class="min-h-11 content-center hover:text-accent">
          ‹ Week {{ previous.number }}
        </NuxtLink>
        <NuxtLink v-if="next" :to="`/weeks/${next.number}`" class="min-h-11 content-center hover:text-accent">
          Week {{ next.number }} ›
        </NuxtLink>
      </div>
    </nav>

    <header class="mt-2 grid gap-4 sm:grid-cols-[1fr_16rem] sm:items-end">
      <div>
        <p
          v-if="week.block || dateRange || currentWeek?.number === week.number"
          class="label flex flex-wrap gap-x-3"
        >
          <span v-if="week.block">{{ week.block }}</span>
          <span v-if="dateRange">{{ dateRange }}</span>
          <span v-if="currentWeek?.number === week.number" class="text-accent">Your week</span>
        </p>
        <h1 class="display mt-1 text-7xl sm:text-8xl">Week {{ week.number }}</h1>
        <button
          v-if="currentWeek?.number !== week.number"
          type="button"
          class="btn btn-quiet mt-3"
          @click="setActiveWeek(week.number)"
        >
          Set as my week
        </button>
      </div>
      <div>
        <p class="text-sm font-semibold">{{ summary.completed }} / {{ summary.total }} workouts completed</p>
        <ProgressBar class="mt-2" :ratio="summary.ratio" label="Week completion" />
      </div>
    </header>

    <section v-if="week.coachNotes" class="mt-6 border-l-2 border-accent pl-4">
      <h2 class="label">Coach notes</h2>
      <p class="mt-1 max-w-prose whitespace-pre-line">{{ week.coachNotes }}</p>
    </section>

    <details v-if="week.originalMessage" class="mt-4 text-sm">
      <summary class="min-h-11 cursor-pointer content-center font-semibold text-muted hover:text-ink">
        Original message
      </summary>
      <p class="panel mt-1 whitespace-pre-line p-4">{{ week.originalMessage }}</p>
    </details>

    <nav class="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]" aria-label="Workouts this week">
      <button
        v-for="workout in week.workouts"
        :key="workout.id"
        type="button"
        class="min-h-14 border px-3 py-2 text-left transition-colors"
        :class="workout.id === selectedId ? 'border-line-strong bg-ink text-bg' : 'border-line bg-surface hover:bg-raised'"
        :aria-current="workout.id === selectedId ? 'true' : undefined"
        @click="select(workout.id)"
      >
        <span class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wider opacity-70">{{ workout.day ?? 'Workout' }}</span>
          <span
            class="text-[11px] font-bold"
            :class="counts.get(workout.id)!.completed === counts.get(workout.id)!.total ? 'text-accent' : 'opacity-70'"
          >
            {{ counts.get(workout.id)!.completed }}/{{ counts.get(workout.id)!.total }}
          </span>
        </span>
        <span class="mt-0.5 block truncate text-sm font-semibold">{{ workout.name }}</span>
      </button>
    </nav>

    <div
      v-if="sessionsFor(selected) > 1"
      class="mt-4 flex gap-2"
      role="group"
      :aria-label="`${selected.name} sessions`"
    >
      <button
        v-for="session in workoutSessions(selected)"
        :key="session"
        type="button"
        class="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border text-sm font-semibold transition-colors sm:max-w-48"
        :class="session === selectedSession ? 'border-accent text-accent' : 'border-line text-muted hover:text-ink'"
        :aria-pressed="session === selectedSession"
        @click="select(selected.id, session)"
      >
        Session {{ session }}
        <StatusTag :status="workoutStatus(selected, sessionProgress(state, week.number, selected, session))" />
      </button>
    </div>

    <div class="mt-8">
      <WorkoutView :key="`${selected.id}:${selectedSession}`" :week="week" :workout="selected" :session="selectedSession" />
    </div>
  </div>
</template>
