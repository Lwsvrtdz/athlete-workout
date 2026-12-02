import { describe, expect, it } from 'vitest'
import type { ProgressState } from '../types/progress'
import {
  createBackup,
  mergeProgress,
  parseBackup,
  sanitizeProgress,
  summarizeProgress,
} from '../utils/backup'
import { buildExerciseHistory } from '../utils/history'
import {
  emptyProgress,
  nextSession,
  progressTotals,
  recentlyCompleted,
  weekSummary,
  workoutStatus,
  workoutSummary,
  workoutUnits,
} from '../utils/progress'
import { fixtureWeek } from './fixtures'

const lower = fixtureWeek.workouts[0]!

function sampleState(): ProgressState {
  return {
    version: 1,
    weeks: {
      '3': {
        'day-1:1': {
          completed: true,
          completedAt: '2026-01-06T10:00:00.000Z',
          updatedAt: '2026-01-06T10:00:00.000Z',
          notes: 'Felt strong',
          rpe: 8,
          exercises: {
            squat: {
              completed: false,
              sets: [
                { completed: true, reps: 8, weight: 60 },
                { completed: true, reps: 8, weight: 60 },
                { completed: true, reps: 8, weight: 62.5 },
                { completed: true, reps: 6, weight: 62.5 },
              ],
            },
          },
        },
      },
    },
  }
}

describe('progress calculations', () => {
  it('counts logged units and derives status', () => {
    expect(workoutStatus(lower, undefined)).toBe('not-started')

    const progress = sampleState().weeks['3']!['day-1:1']!
    expect(workoutUnits(lower, { ...progress, completed: false })).toMatchObject({ done: 4, total: 13 })
    expect(workoutStatus(lower, { ...progress, completed: false })).toBe('in-progress')
    expect(workoutStatus(lower, progress)).toBe('completed')
  })

  it('summarises a week and overall totals', () => {
    const state = sampleState()

    expect(weekSummary(fixtureWeek, state)).toMatchObject({ completed: 1, total: 4, isComplete: false })
    expect(progressTotals([fixtureWeek], state)).toMatchObject({
      completedWorkouts: 1,
      completedWeeks: 0,
      recentActiveWeeks: 1,
    })
    expect(recentlyCompleted([fixtureWeek], state, 5).map((entry) => [entry.workout.id, entry.session])).toEqual([
      ['day-1', 1],
    ])
  })

  it('tracks each session of a workout separately', () => {
    const state = sampleState()

    expect(workoutSummary(fixtureWeek, lower, state)).toEqual({ total: 2, completed: 1 })
    expect(nextSession(fixtureWeek, state)).toMatchObject({ session: 1, workout: { id: 'day-2' } })

    state.weeks['3']!['day-2:1'] = { completed: true, updatedAt: '2026-01-07T10:00:00.000Z', exercises: {} }
    expect(nextSession(fixtureWeek, state)).toMatchObject({ session: 2, workout: { id: 'day-1' } })
  })

  it('honours a workout-level sessions override', () => {
    const week = structuredClone(fixtureWeek)
    week.workouts[1]!.sessions = 1

    expect(weekSummary(week, emptyProgress()).total).toBe(3)
  })

  it('builds exercise history from completed sets only', () => {
    const [squat] = buildExerciseHistory([fixtureWeek], sampleState())

    expect(squat).toMatchObject({ name: 'Squat', bestWeight: 62.5 })
    expect(squat!.entries[0]!.sets).toHaveLength(4)
  })
})

describe('sessions', () => {
  it('counts each workout twice by default and honours an override', () => {
    const state = sampleState()
    expect(workoutSummary(fixtureWeek, lower, state)).toEqual({ total: 2, completed: 1 })

    const once = { ...fixtureWeek, workouts: [{ ...lower, sessions: 1 }] }
    expect(weekSummary(once, state)).toMatchObject({ total: 1, completed: 1, isComplete: true })
  })

  it('picks the next session round-robin across workouts', () => {
    const state = sampleState()
    expect(nextSession(fixtureWeek, state)).toMatchObject({ session: 1 })
    expect(nextSession(fixtureWeek, state)!.workout.id).toBe('day-2')

    state.weeks['3']!['day-2:1'] = { ...state.weeks['3']!['day-1:1']! }
    expect(nextSession(fixtureWeek, state)).toMatchObject({ session: 2 })
    expect(nextSession(fixtureWeek, state)!.workout.id).toBe('day-1')
  })
})

describe('backup', () => {
  it('round-trips through export and import', () => {
    const result = parseBackup(JSON.stringify(createBackup(sampleState())))

    expect(result.ok).toBe(true)
    if (result.ok) expect(result.backup.progress).toEqual(sampleState())
  })

  it('rejects invalid files with a readable error', () => {
    expect(parseBackup('not json')).toMatchObject({ ok: false })
    expect(parseBackup('{"app":"other"}')).toMatchObject({ ok: false })
    expect(
      parseBackup(JSON.stringify({ app: 'training-hub', formatVersion: 99, progress: {} })),
    ).toMatchObject({ ok: false, error: expect.stringContaining('newer') })
    expect(
      parseBackup(JSON.stringify({ app: 'training-hub', formatVersion: 1, progress: { weeks: { x: {} } } })),
    ).toMatchObject({ ok: false })
  })

  it('sanitises unexpected field types', () => {
    const cleaned = sanitizeProgress({
      weeks: {
        '1': {
          a: {
            completed: 'yes',
            notes: 5,
            updatedAt: '2026-01-01T00:00:00.000Z',
            exercises: { x: { sets: [{ completed: true, reps: 'many', weight: 20 }] } },
          },
        },
      },
    })

    expect(cleaned?.weeks['1']?.a).toMatchObject({ completed: false, notes: undefined })
    expect(cleaned?.weeks['1']?.a?.exercises.x?.sets[0]).toEqual({ completed: true, reps: null, weight: 20 })
  })

  it('merges by keeping the most recently updated workout', () => {
    const current = sampleState()
    const incoming = sampleState()
    incoming.weeks['3']!['day-1:1']!.updatedAt = '2026-01-07T10:00:00.000Z'
    incoming.weeks['3']!['day-1:1']!.notes = 'Newer note'
    incoming.weeks['4'] = { 'day-1:1': { ...incoming.weeks['3']!['day-1:1']!, notes: 'Other week' } }

    const merged = mergeProgress(current, incoming)
    expect(merged.weeks['3']!['day-1:1']!.notes).toBe('Newer note')
    expect(summarizeProgress(merged)).toEqual({ weeks: 2, workouts: 2, completed: 2 })

    const stale = mergeProgress(incoming, current)
    expect(stale.weeks['3']!['day-1:1']!.notes).toBe('Newer note')
  })

  it('drops empty workout records', () => {
    const state = emptyProgress()
    state.weeks['1'] = { a: { completed: false, updatedAt: '2026-01-01T00:00:00.000Z', exercises: {} } }

    expect(sanitizeProgress(state)?.weeks).toEqual({})
  })
})
