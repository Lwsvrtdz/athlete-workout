import type { ProgressState } from '../types/progress'
import type { TrainingWeek } from '../types/workout'
import { getTrackables } from './workout'
import { sessionProgress, workoutSessions } from './progress'

export interface HistoryEntry {
  weekNumber: number
  workoutId: string
  session: number
  workoutName: string
  date: string
  sets: { reps: number | null; weight: number | null }[]
}

export interface ExerciseHistory {
  key: string
  name: string
  entries: HistoryEntry[]
  bestWeight: number | null
}

export function buildExerciseHistory(weeks: TrainingWeek[], state: ProgressState): ExerciseHistory[] {
  const byName = new Map<string, ExerciseHistory>()

  for (const week of weeks) {
    for (const workout of week.workouts) {
      for (const session of workoutSessions(workout)) {
        const progress = sessionProgress(state, week.number, workout, session)
        if (!progress) continue

        for (const trackable of getTrackables(workout)) {
          if (trackable.kind !== 'exercise') continue

          const sets = (progress.exercises[trackable.id]?.sets ?? [])
            .slice(0, trackable.setCount)
            .filter((set) => set?.completed && (set.reps != null || set.weight != null))
            .map((set) => ({ reps: set.reps, weight: set.weight }))
          if (sets.length === 0) continue

          const key = trackable.name.trim().toLowerCase()
          const history = byName.get(key) ?? { key, name: trackable.name, entries: [], bestWeight: null }
          history.entries.push({
            weekNumber: week.number,
            workoutId: workout.id,
            session,
            workoutName: workout.name,
            date: progress.completedAt ?? progress.updatedAt,
            sets,
          })
          for (const set of sets) {
            if (set.weight != null && (history.bestWeight === null || set.weight > history.bestWeight)) {
              history.bestWeight = set.weight
            }
          }
          byName.set(key, history)
        }
      }
    }
  }

  return [...byName.values()]
    .map((history) => ({
      ...history,
      entries: history.entries.sort((a, b) => b.date.localeCompare(a.date)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}
