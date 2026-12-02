<script setup lang="ts">
const { weeks, currentWeek, setActiveWeek } = useWeeks()
const { state } = useWorkoutProgress()

const summary = computed(() => (currentWeek.value ? weekSummary(currentWeek.value, state.value) : null))
const dateRange = computed(() =>
  currentWeek.value ? formatDateRange(currentWeek.value.startDate, currentWeek.value.endDate) : null,
)

const schedule = computed(() =>
  (currentWeek.value?.workouts ?? []).map((workout) => ({
    workout,
    ...workoutSummary(currentWeek.value!, workout, state.value),
  })),
)
const upNext = computed(() => (currentWeek.value ? nextSession(currentWeek.value, state.value) : null))

const recent = computed(() => recentlyCompleted(weeks, state.value, 5))
const previousWeeks = computed(() =>
  [...weeks].filter((week) => week.number < (currentWeek.value?.number ?? 0)).reverse().slice(0, 6),
)
</script>

<template>
  <div>
    <EmptyState v-if="!currentWeek" title="No training weeks yet">
      <p>No training weeks have been added yet. Each training week lives in its own file in <code>data/workouts</code>.</p>
      <p>
        To add the first one, copy the coach's workout message from Messenger and ask your AI coding agent
        to “add this week”. It converts the message into <code>week-&lt;number&gt;.ts</code> and the week
        shows up here.
      </p>
    </EmptyState>

    <template v-else>
      <section class="grid gap-6 border-b border-line-strong pb-8 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <p class="label flex flex-wrap gap-x-3">
            <span class="text-accent">Your week</span>
            <span v-if="currentWeek.block">{{ currentWeek.block }}</span>
            <span v-if="dateRange">{{ dateRange }}</span>
          </p>
          <h1 class="display mt-1 text-8xl sm:text-9xl">Week {{ currentWeek.number }}</h1>
          <label v-if="weeks.length > 1" class="mt-4 block max-w-xs" for="active-week">
            <span class="label">I'm on</span>
            <select
              id="active-week"
              class="field mt-1"
              :value="currentWeek.number"
              @change="setActiveWeek(Number(($event.target as HTMLSelectElement).value))"
            >
              <option v-for="week in weeks" :key="week.number" :value="week.number">
                Week {{ week.number }}
              </option>
            </select>
          </label>
        </div>
        <div v-if="summary">
          <p class="text-sm font-semibold">{{ summary.completed }} / {{ summary.total }} workouts completed</p>
          <ProgressBar class="mt-2" :ratio="summary.ratio" label="Week completion" />
          <NuxtLink
            v-if="upNext"
            class="btn btn-primary mt-4 w-full"
            :to="{ path: `/weeks/${currentWeek.number}`, query: { workout: upNext.workout.id, session: upNext.session } }"
          >
            {{ upNext.status === 'in-progress' ? 'Continue' : 'Start' }}: {{ upNext.workout.day ?? upNext.workout.name }} · Session {{ upNext.session }}
          </NuxtLink>
          <NuxtLink v-else class="btn mt-4 w-full" :to="`/weeks/${currentWeek.number}`">
            Week complete · Review
          </NuxtLink>
        </div>
      </section>

      <div class="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <section aria-labelledby="schedule-heading">
          <h2 id="schedule-heading" class="label text-ink">This week's schedule</h2>
          <ul class="mt-2 border-t border-line-strong">
            <li v-for="item in schedule" :key="item.workout.id" class="border-b border-line">
              <NuxtLink
                :to="{ path: `/weeks/${currentWeek.number}`, query: { workout: item.workout.id } }"
                class="grid grid-cols-[5.5rem_1fr_auto] items-center gap-x-3 px-1 py-3 hover:bg-raised"
              >
                <span class="label" :class="item.workout === upNext?.workout ? 'text-accent' : ''">
                  {{ item.workout.day ?? 'Workout' }}
                </span>
                <span class="min-w-0">
                  <span class="block truncate font-semibold">{{ item.workout.name }}</span>
                  <span v-if="item.workout.category" class="text-xs text-muted">
                    {{ CATEGORY_LABELS[item.workout.category] }}
                  </span>
                </span>
                <span class="text-right">
                  <span
                    class="block text-xs font-semibold"
                    :class="item.completed === item.total ? 'text-accent' : ''"
                  >
                    {{ item.completed }} / {{ item.total }} done
                  </span>
                  <span
                    v-if="item.workout === upNext?.workout"
                    class="text-[11px] font-bold uppercase tracking-wider text-accent"
                  >
                    Up next
                  </span>
                </span>
              </NuxtLink>
            </li>
          </ul>
        </section>

        <aside class="space-y-8">
          <section aria-labelledby="recent-heading">
            <h2 id="recent-heading" class="label text-ink">Recently completed</h2>
            <ul v-if="recent.length" class="mt-2 border-t border-line-strong">
              <li v-for="entry in recent" :key="`${entry.week.number}-${entry.workout.id}-${entry.session}`" class="border-b border-line">
                <NuxtLink
                  :to="{ path: `/weeks/${entry.week.number}`, query: { workout: entry.workout.id, session: entry.session } }"
                  class="block px-1 py-2.5 hover:bg-raised"
                >
                  <span class="block truncate text-sm font-semibold">{{ entry.workout.name }}</span>
                  <span class="text-xs text-muted">
                    Week {{ entry.week.number }}{{ entry.workout.day ? ` · ${entry.workout.day}` : '' }} · Session {{ entry.session }} ·
                    {{ formatTimestamp(entry.completedAt) }}
                  </span>
                </NuxtLink>
              </li>
            </ul>
            <p v-else class="mt-2 border-t border-line-strong pt-3 text-sm text-muted">
              Completed workouts will appear here.
            </p>
          </section>

          <section v-if="previousWeeks.length" aria-labelledby="previous-heading">
            <h2 id="previous-heading" class="label text-ink">Previous weeks</h2>
            <ul class="mt-2 grid grid-cols-3 gap-2">
              <li v-for="week in previousWeeks" :key="week.number">
                <NuxtLink
                  :to="`/weeks/${week.number}`"
                  class="flex min-h-11 items-center justify-center rounded-md border border-line bg-surface font-display text-xl font-bold uppercase hover:border-line-strong"
                >
                  Wk {{ week.number }}
                </NuxtLink>
              </li>
            </ul>
            <NuxtLink to="/weeks" class="mt-3 inline-block text-sm font-semibold underline">All weeks</NuxtLink>
          </section>
        </aside>
      </div>
    </template>
  </div>
</template>
