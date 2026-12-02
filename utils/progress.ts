import type {
  ExerciseProgress,
  ProgressState,
  WorkoutProgress,
  WorkoutStatus,
} from '../types/progress'
import type { Trackable, TrainingWeek, Workout } from '../types/workout'
import { buildSessionKey, getTrackables, sessionsFor } from './workout'

export function emptyProgress(): ProgressState {
  return { version: 1, weeks: {} }
}

export function isTrackableDone(trackable: Trackable, progress?: ExerciseProgress): boolean {
  if (!progress) return false
  if (trackable.setCount === 0) return progress.completed
  return completedSetCount(trackable, progress) === trackable.setCount
}

export function completedSetCount(trackable: Trackable, progress?: ExerciseProgress): number {
  if (!progress) return 0
  return progress.sets.slice(0, trackable.setCount).filter((set) => set?.completed).length
}

export function workoutUnits(workout: Workout, progress?: WorkoutProgress) {
  let done = 0
  let total = 0

  for (const trackable of getTrackables(workout)) {
    const entry = progress?.exercises[trackable.id]
    if (trackable.setCount === 0) {
      total += 1
      done += entry?.completed ? 1 : 0
    } else {
      total += trackable.setCount
      done += completedSetCount(trackable, entry)
    }
  }

  return { done, total, ratio: total === 0 ? 0 : done / total }
}

export function workoutStatus(workout: Workout, progress?: WorkoutProgress): WorkoutStatus {
  if (progress?.completed) return 'completed'
  return workoutUnits(workout, progress).done > 0 ? 'in-progress' : 'not-started'
}

export function sessionProgress(
  state: ProgressState,
  weekNumber: number,
  workout: Workout,
  session: number,
): WorkoutProgress | undefined {
  return state.weeks[String(weekNumber)]?.[buildSessionKey(workout.id, session)]
}

export function workoutSessions(workout: Workout) {
  return Array.from({ length: sessionsFor(workout) }, (_, index) => index + 1)
}

export function weekSummary(week: TrainingWeek, state: ProgressState) {
  let total = 0
  let completed = 0
  let started = false

  for (const workout of week.workouts) {
    for (const session of workoutSessions(workout)) {
      const progress = sessionProgress(state, week.number, workout, session)
      total += 1
      if (progress?.completed) completed += 1
      if (workoutStatus(workout, progress) !== 'not-started') started = true
    }
  }

  return {
    total,
    completed,
    ratio: total === 0 ? 0 : completed / total,
    isComplete: total > 0 && completed === total,
    started,
  }
}

export function workoutSummary(week: TrainingWeek, workout: Workout, state: ProgressState) {
  const sessions = workoutSessions(workout)
  const completed = sessions.filter(
    (session) => sessionProgress(state, week.number, workout, session)?.completed,
  ).length
  return { total: sessions.length, completed }
}

/** Session 1 of every workout first, then session 2, ... (A, B, A, B). */
export function nextSession(week: TrainingWeek, state: ProgressState) {
  const rounds = Math.max(0, ...week.workouts.map(sessionsFor))

  for (let session = 1; session <= rounds; session++) {
    for (const workout of week.workouts) {
      if (session > sessionsFor(workout)) continue
      const progress = sessionProgress(state, week.number, workout, session)
      if (!progress?.completed) {
        return { workout, session, status: workoutStatus(workout, progress) }
      }
    }
  }
  return null
}

export function recentlyCompleted(weeks: TrainingWeek[], state: ProgressState, limit: number) {
  const entries: { week: TrainingWeek; workout: Workout; session: number; completedAt: string }[] = []

  for (const week of weeks) {
    for (const workout of week.workouts) {
      for (const session of workoutSessions(workout)) {
        const progress = sessionProgress(state, week.number, workout, session)
        if (progress?.completed) {
          entries.push({
            week,
            workout,
            session,
            completedAt: progress.completedAt ?? progress.updatedAt,
          })
        }
      }
    }
  }

  return entries.sort((a, b) => b.completedAt.localeCompare(a.completedAt)).slice(0, limit)
}

export function progressTotals(weeks: TrainingWeek[], state: ProgressState) {
  const summaries = weeks.map((week) => ({ week, summary: weekSummary(week, state) }))
  const completedWorkouts = summaries.reduce((sum, { summary }) => sum + summary.completed, 0)
  const recent = summaries.slice(-8)

  return {
    completedWorkouts,
    totalWorkouts: summaries.reduce((sum, { summary }) => sum + summary.total, 0),
    completedWeeks: summaries.filter(({ summary }) => summary.isComplete).length,
    totalWeeks: weeks.length,
    recentActiveWeeks: recent.filter(({ summary }) => summary.completed > 0).length,
    recentWeeks: recent.length,
  }
}

export function isWorkoutProgressEmpty(progress: WorkoutProgress): boolean {
  return (
    !progress.completed &&
    !progress.notes &&
    !progress.actualDuration &&
    !progress.actualDistance &&
    progress.rpe == null &&
    Object.values(progress.exercises).every(
      (entry) =>
        !entry.completed &&
        !entry.result &&
        !entry.actualDistance &&
        !entry.actualDuration &&
        entry.sets.every((set) => !set.completed && set.reps == null && set.weight == null),
    )
  )
}
