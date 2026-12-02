import { describe, expect, it } from 'vitest'
import { weeks } from '../data/workouts'
import { findCurrentWeek, getTrackables, resolveActiveWeek, validateWeek } from '../utils/workout'
import { fixtureWeek } from './fixtures'

describe('registered workout data', () => {
  it('loads without validation problems', () => {
    expect(weeks.flatMap(validateWeek)).toEqual([])
  })
})

describe('validateWeek', () => {
  it('accepts a well-formed week', () => {
    expect(validateWeek(fixtureWeek)).toEqual([])
  })

  it('reports duplicate ids, bad dates and invalid sets', () => {
    const broken = structuredClone(fixtureWeek)
    broken.startDate = '2026-02-30'
    broken.workouts[1]!.sessions = 0
    broken.workouts[1]!.main.push({ kind: 'exercise', id: 'bad-video', name: 'Video', videoUrl: 'youtube.com/x' })
    broken.workouts[0]!.main.push({ kind: 'exercise', id: 'squat', name: 'Again', sets: 0 })

    const problems = validateWeek(broken)
    expect(problems.some((problem) => problem.includes('startDate'))).toBe(true)
    expect(problems.some((problem) => problem.includes('duplicate id "squat"'))).toBe(true)
    expect(problems.some((problem) => problem.includes('invalid "sets"'))).toBe(true)
  })

  it('rejects invalid sessions and video links', () => {
    const broken = structuredClone(fixtureWeek)
    broken.workouts[0]!.sessions = 0
    broken.workouts[1]!.main = [{ kind: 'exercise', id: 'run', name: 'Run', videoUrl: 'youtube.com/x' }]

    const problems = validateWeek(broken)
    expect(problems.some((problem) => problem.includes('"sessions"'))).toBe(true)
    expect(problems.some((problem) => problem.includes('"videoUrl"'))).toBe(true)
    expect(problems.some((problem) => problem.includes('"sessions"'))).toBe(true)
    expect(problems.some((problem) => problem.includes('"videoUrl"'))).toBe(true)
  })
})

describe('getTrackables', () => {
  it('resolves set counts for exercises, per-set prescriptions and groups', () => {
    const trackables = getTrackables(fixtureWeek.workouts[0]!)

    expect(trackables.map((item) => [item.id, item.setCount])).toEqual([
      ['squat', 4],
      ['ramp', 2],
      ['ss1', 3],
      ['ss2', 3],
      ['amrap', 0],
    ])
  })
})

describe('findCurrentWeek', () => {
  const dated = [
    { ...fixtureWeek, number: 1, startDate: '2026-01-05', endDate: '2026-01-11' },
    { ...fixtureWeek, number: 2, startDate: '2026-01-12', endDate: '2026-01-18' },
    { ...fixtureWeek, number: 3, startDate: undefined, endDate: undefined },
  ]

  it('picks the week containing today', () => {
    expect(findCurrentWeek(dated, '2026-01-13')?.number).toBe(2)
  })

  it('falls back to the highest week number', () => {
    expect(findCurrentWeek(dated, '2027-01-01')?.number).toBe(3)
    expect(findCurrentWeek(dated, null)?.number).toBe(3)
  })

  it('returns null without weeks', () => {
    expect(findCurrentWeek([], null)).toBeNull()
  })
})

describe('resolveActiveWeek', () => {
  const dated = [
    { ...fixtureWeek, number: 1, startDate: '2026-01-05', endDate: '2026-01-11' },
    { ...fixtureWeek, number: 2, startDate: '2026-01-12', endDate: '2026-01-18' },
    { ...fixtureWeek, number: 3, startDate: undefined, endDate: undefined },
  ]

  it('uses the athlete\'s chosen week when that week exists', () => {
    expect(resolveActiveWeek(dated, 1, '2026-01-13')?.number).toBe(1)
  })

  it('falls back when nothing is chosen or the choice is not in the archive', () => {
    expect(resolveActiveWeek(dated, null, '2026-01-13')?.number).toBe(2)
    expect(resolveActiveWeek(dated, 9, '2026-01-13')?.number).toBe(2)
  })
})
