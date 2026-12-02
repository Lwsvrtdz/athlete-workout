import type {
  Exercise,
  ExerciseGroup,
  Trackable,
  TrainingWeek,
  Workout,
  WorkoutBlock,
  WorkoutSectionKey,
} from '../types/workout'

export const WORKOUT_SECTIONS: { key: WorkoutSectionKey; label: string }[] = [
  { key: 'warmup', label: 'Warm-up' },
  { key: 'main', label: 'Main' },
  { key: 'finisher', label: 'Finisher' },
  { key: 'cooldown', label: 'Cooldown' },
]

export const DEFAULT_SESSIONS_PER_WORKOUT = 2

export function sessionsFor(workout: Workout): number {
  return workout.sessions ?? DEFAULT_SESSIONS_PER_WORKOUT
}

/** Progress is stored per session, so the same workout can be logged separately each time it is done. */
export function buildSessionKey(workoutId: string, session: number): string {
  return `${workoutId}:${session}`
}

const GENERIC_WORKOUT_NAME = /^(Week \d+(\.\d)?|Workout \d+)$/

export function workoutLabel(week: Pick<TrainingWeek, 'number'>, workout: Pick<Workout, 'name'>): string {
  const weekLabel = `Week ${week.number}`
  const title = workout.name.trim()
  return title && !GENERIC_WORKOUT_NAME.test(title) ? `${weekLabel} - ${title}` : weekLabel
}

export function defineWeek(week: TrainingWeek): TrainingWeek {
  return week
}

export function setCountFor(exercise: Exercise, group?: ExerciseGroup): number {
  return exercise.perSet?.length ?? exercise.sets ?? group?.sets ?? 0
}

export function sectionBlocks(workout: Workout, key: WorkoutSectionKey): WorkoutBlock[] {
  return workout[key] ?? []
}

export function getTrackables(workout: Workout): Trackable[] {
  const trackables: Trackable[] = []

  for (const { key } of WORKOUT_SECTIONS) {
    for (const block of sectionBlocks(workout, key)) {
      if (block.kind === 'exercise') {
        trackables.push({
          id: block.id,
          name: block.name,
          kind: 'exercise',
          setCount: setCountFor(block),
          exercise: block,
        })
      } else if (block.kind === 'group' && block.format === 'superset') {
        for (const item of block.items) {
          trackables.push({
            id: item.id,
            name: item.name,
            kind: 'exercise',
            setCount: setCountFor(item, block),
            exercise: item,
          })
        }
      } else if (block.kind === 'group') {
        trackables.push({
          id: block.id,
          name: block.title ?? block.format,
          kind: 'group',
          setCount: block.rounds ?? 1,
          group: block,
        })
      }
    }
  }

  return trackables
}

export function sortedWeeks(weeks: TrainingWeek[]): TrainingWeek[] {
  return [...weeks].sort((a, b) => a.number - b.number)
}

/** The athlete's chosen week, or the first week (week 1) when they have not chosen one that exists. */
export function resolveActiveWeek(weeks: TrainingWeek[], chosen: number | null): TrainingWeek | null {
  if (chosen != null) {
    const match = weeks.find((week) => week.number === chosen)
    if (match) return match
  }
  return sortedWeeks(weeks)[0] ?? null
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

export function validateWeek(week: TrainingWeek): string[] {
  const problems: string[] = []
  const label = `Week ${week.number}`

  if (!/^\d+(\.\d)?$/.test(String(week.number)) || week.number < 1) {
    problems.push(`${label}: "number" must be a positive whole number or have one decimal (e.g. 9.5)`)
  }

  for (const field of ['startDate', 'endDate'] as const) {
    const value = week[field]
    if (value !== undefined && !isValidIsoDate(value)) {
      problems.push(`${label}: "${field}" must be a real YYYY-MM-DD date`)
    }
  }
  if (week.startDate && week.endDate && week.startDate > week.endDate) {
    problems.push(`${label}: "startDate" is after "endDate"`)
  }

  if (week.workouts.length === 0) problems.push(`${label}: has no workouts`)

  const workoutIds = new Set<string>()
  for (const workout of week.workouts) {
    const where = `${label} / ${workout.id || '(missing id)'}`

    if (!workout.id) problems.push(`${label}: a workout has no id`)
    else if (workoutIds.has(workout.id)) problems.push(`${where}: duplicate workout id`)
    workoutIds.add(workout.id)

    if (!workout.name) problems.push(`${where}: missing name`)
    if (workout.sessions !== undefined && (!Number.isInteger(workout.sessions) || workout.sessions < 1)) {
      problems.push(`${where}: "sessions" must be a positive integer`)
    }

    const ids = new Set<string>()
    const claim = (id: string | undefined, what: string) => {
      if (!id) problems.push(`${where}: ${what} has no id`)
      else if (ids.has(id)) problems.push(`${where}: duplicate id "${id}"`)
      ids.add(id ?? '')
    }
    const checkSets = (exercise: Exercise) => {
      for (const url of [exercise.videoUrl, exercise.secondVideoUrl]) {
        if (url !== undefined && !/^https?:\/\//.test(url)) {
          problems.push(`${where}: "${exercise.name}" has an invalid "videoUrl"`)
        }
      }
      if (exercise.sets !== undefined && (!Number.isInteger(exercise.sets) || exercise.sets < 1)) {
        problems.push(`${where}: "${exercise.name}" has an invalid "sets"`)
      }
      if (exercise.perSet && exercise.perSet.length === 0) {
        problems.push(`${where}: "${exercise.name}" has an empty "perSet"`)
      }
    }

    for (const { key } of WORKOUT_SECTIONS) {
      for (const block of sectionBlocks(workout, key)) {
        if (block.kind === 'exercise') {
          claim(block.id, `exercise "${block.name}"`)
          checkSets(block)
        } else if (block.kind === 'group') {
          claim(block.id, `group "${block.title ?? block.format}"`)
          if (block.items.length === 0) problems.push(`${where}: group "${block.id}" has no items`)
          for (const item of block.items) {
            claim(item.id, `exercise "${item.name}"`)
            checkSets(item)
          }
        } else {
          claim(block.id, 'note')
        }
      }
    }

    if (workout.main.length === 0) problems.push(`${where}: "main" is empty`)
  }

  return problems
}
