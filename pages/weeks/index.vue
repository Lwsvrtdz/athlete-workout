<script setup lang="ts">
useHead({ title: 'Weeks · Training Hub Etivac' })

const { weeks, currentWeek } = useWeeks()
const { state } = useWorkoutProgress()

const query = ref('')
const status = ref<'all' | 'incomplete' | 'completed'>('all')
const block = ref('')
const newestFirst = ref(true)

const blocks = [...new Set(weeks.flatMap((week) => (week.block ? [week.block] : [])))]

const searchIndex = new Map(
  weeks.map((week) => [
    week.number,
    [
      `week ${week.number}`,
      week.block,
      ...week.workouts.flatMap((workout) => [
        workout.name,
        ...getTrackables(workout).map((trackable) => trackable.name),
      ]),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase(),
  ]),
)

const visible = computed(() => {
  const needle = query.value.trim().toLowerCase()
  const filtered = weeks.filter((week) => {
    if (block.value && week.block !== block.value) return false
    if (needle && !/^\d+$/.test(needle) && !searchIndex.get(week.number)!.includes(needle)) return false
    if (needle && /^\d+$/.test(needle) && !String(week.number).startsWith(needle)) return false
    if (status.value === 'all') return true
    const complete = weekSummary(week, state.value).isComplete
    return status.value === 'completed' ? complete : !complete
  })
  return newestFirst.value ? [...filtered].reverse() : filtered
})

const rows = computed(() =>
  visible.value.map((week, index) => ({
    week,
    heading: week.block && week.block !== visible.value[index - 1]?.block ? week.block : null,
  })),
)

function clearFilters() {
  query.value = ''
  status.value = 'all'
  block.value = ''
}
</script>

<template>
  <div>
    <p class="label">{{ weeks.length }} {{ weeks.length === 1 ? 'week' : 'weeks' }}</p>
    <h1 class="display mt-1 text-6xl sm:text-7xl">Weeks</h1>

    <EmptyState v-if="weeks.length === 0" class="mt-8" title="No weeks yet">
      <p>Weeks appear here once they are added to <code>data/workouts</code>.</p>
    </EmptyState>

    <template v-else>
      <form class="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-[1fr_auto_auto_auto]" role="search" @submit.prevent>
        <label class="sr-only" for="week-search">Search weeks</label>
        <input
          id="week-search"
          v-model="query"
          class="field col-span-2 sm:col-span-1"
          type="search"
          placeholder="Week number, workout or exercise"
        />
        <label class="sr-only" for="week-status">Status</label>
        <select id="week-status" v-model="status" class="field">
          <option value="all">All weeks</option>
          <option value="incomplete">Incomplete</option>
          <option value="completed">Completed</option>
        </select>
        <template v-if="blocks.length">
          <label class="sr-only" for="week-block">Training block</label>
          <select id="week-block" v-model="block" class="field">
            <option value="">All blocks</option>
            <option v-for="name in blocks" :key="name" :value="name">{{ name }}</option>
          </select>
        </template>
        <button type="button" class="btn col-span-2 sm:col-span-1" @click="newestFirst = !newestFirst">
          {{ newestFirst ? 'Newest first' : 'Oldest first' }}
        </button>
      </form>

      <div class="mt-4 border-t border-line-strong">
        <template v-for="row in rows" :key="row.week.number">
          <h2 v-if="row.heading" class="label bg-raised px-1 py-2 text-ink">{{ row.heading }}</h2>
          <WeekRow :week="row.week" :is-current="currentWeek?.number === row.week.number" />
        </template>
      </div>

      <div v-if="rows.length === 0" class="py-10 text-center">
        <p class="text-muted">No weeks match.</p>
        <button class="btn mt-3" @click="clearFilters">Clear filters</button>
      </div>
    </template>
  </div>
</template>
