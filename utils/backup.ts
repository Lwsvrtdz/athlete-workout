import type {
  ExerciseProgress,
  ProgressBackup,
  ProgressState,
  SetProgress,
  WorkoutProgress,
} from '../types/progress'
import { emptyProgress, isWorkoutProgressEmpty } from './progress'

export const BACKUP_APP = 'training-hub'
export const BACKUP_FORMAT_VERSION = 1

type ParseResult = { ok: true; backup: ProgressBackup } | { ok: false; error: string }

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const optionalString = (value: unknown): string | undefined =>
  typeof value === 'string' && value !== '' ? value : undefined

const nullableNumber = (value: unknown): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null

function sanitizeSet(value: unknown): SetProgress {
  const set = isRecord(value) ? value : {}
  return {
    completed: set.completed === true,
    reps: nullableNumber(set.reps),
    weight: nullableNumber(set.weight),
  }
}

function sanitizeExercise(value: unknown): ExerciseProgress | null {
  if (!isRecord(value)) return null
  return {
    completed: value.completed === true,
    sets: Array.isArray(value.sets) ? value.sets.map(sanitizeSet) : [],
    actualDistance: optionalString(value.actualDistance),
    actualDuration: optionalString(value.actualDuration),
    result: optionalString(value.result),
  }
}

function sanitizeWorkout(value: unknown): WorkoutProgress | null {
  if (!isRecord(value)) return null

  const exercises: Record<string, ExerciseProgress> = {}
  if (isRecord(value.exercises)) {
    for (const [id, entry] of Object.entries(value.exercises)) {
      const exercise = sanitizeExercise(entry)
      if (exercise) exercises[id] = exercise
    }
  }

  const updatedAt =
    typeof value.updatedAt === 'string' && !Number.isNaN(Date.parse(value.updatedAt))
      ? value.updatedAt
      : new Date(0).toISOString()

  return {
    completed: value.completed === true,
    completedAt: optionalString(value.completedAt),
    updatedAt,
    rpe: nullableNumber(value.rpe),
    actualDuration: optionalString(value.actualDuration),
    actualDistance: optionalString(value.actualDistance),
    notes: optionalString(value.notes),
    exercises,
  }
}

export function sanitizeProgress(value: unknown): ProgressState | null {
  if (!isRecord(value) || !isRecord(value.weeks)) return null

  const state = emptyProgress()
  for (const [week, workouts] of Object.entries(value.weeks)) {
    if (!/^\d+(\.\d)?$/.test(week) || !isRecord(workouts)) return null

    for (const [workoutId, entry] of Object.entries(workouts)) {
      const workout = sanitizeWorkout(entry)
      if (!workout) return null
      if (isWorkoutProgressEmpty(workout)) continue
      state.weeks[week] ??= {}
      state.weeks[week][workoutId] = workout
    }
  }
  return state
}

export function createBackup(progress: ProgressState, now = new Date()): ProgressBackup {
  return {
    app: BACKUP_APP,
    formatVersion: BACKUP_FORMAT_VERSION,
    exportedAt: now.toISOString(),
    progress,
  }
}

export function parseBackup(text: string): ParseResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, error: 'This file is not valid JSON.' }
  }

  if (!isRecord(data) || data.app !== BACKUP_APP) {
    return { ok: false, error: 'This is not a Training Hub Etivac backup file.' }
  }
  if (typeof data.formatVersion !== 'number' || data.formatVersion > BACKUP_FORMAT_VERSION) {
    return { ok: false, error: 'This backup was made by a newer version of Training Hub Etivac.' }
  }
  if (data.formatVersion < 1) {
    return { ok: false, error: 'Unsupported backup format version.' }
  }

  const progress = sanitizeProgress(data.progress)
  if (!progress) return { ok: false, error: 'The progress data in this file is damaged.' }

  const exportedAt =
    typeof data.exportedAt === 'string' && !Number.isNaN(Date.parse(data.exportedAt))
      ? data.exportedAt
      : new Date(0).toISOString()

  return {
    ok: true,
    backup: { app: BACKUP_APP, formatVersion: BACKUP_FORMAT_VERSION, exportedAt, progress },
  }
}

export function mergeProgress(current: ProgressState, incoming: ProgressState): ProgressState {
  const merged = structuredClone(current)

  for (const [week, workouts] of Object.entries(incoming.weeks)) {
    for (const [workoutId, entry] of Object.entries(workouts)) {
      const existing = merged.weeks[week]?.[workoutId]
      if (!existing || entry.updatedAt > existing.updatedAt) {
        merged.weeks[week] ??= {}
        merged.weeks[week][workoutId] = structuredClone(entry)
      }
    }
  }
  return merged
}

export function summarizeProgress(progress: ProgressState) {
  let workouts = 0
  let completed = 0
  for (const entries of Object.values(progress.weeks)) {
    for (const entry of Object.values(entries)) {
      workouts += 1
      if (entry.completed) completed += 1
    }
  }
  return { weeks: Object.keys(progress.weeks).length, workouts, completed }
}
