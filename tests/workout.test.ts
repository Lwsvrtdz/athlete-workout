import { describe, expect, it } from 'vitest'
import { weeks } from '../data/workouts'
import { getTrackables, resolveActiveWeek, validateWeek, workoutLabel } from '../utils/workout'
import { fixtureWeek } from './fixtures'

describe('workoutLabel', () => {
  it('shows the week number followed by a real workout title', () => {
    expect(workoutLabel({ number: 14 }, { name: 'Hinge & Vertical Pull' })).toBe('Week 14 - Hinge & Vertical Pull')
  })

  it('shows only the week number when there is no title', () => {
    expect(workoutLabel({ number: 8 }, { name: 'Week 8' })).toBe('Week 8')
    expect(workoutLabel({ number: 9.5 }, { name: 'Workout 1' })).toBe('Week 9.5')
    expect(workoutLabel({ number: 3 }, { name: '  ' })).toBe('Week 3')
  })
})

describe('registered workout data', () => {
  it('loads without validation problems', () => {
    expect(weeks.flatMap(validateWeek)).toEqual([])
  })
})

describe('validateWeek', () => {
  it('accepts a well-formed week', () => {
    expect(validateWeek(fixtureWeek)).toEqual([])
  })

  it('accepts one-decimal week numbers like 9.5 and rejects others', () => {
    expect(validateWeek({ ...fixtureWeek, number: 9.5 })).toEqual([])
    expect(validateWeek({ ...fixtureWeek, number: 9.55 }).some((problem) => problem.includes('"number"'))).toBe(true)
    expect(validateWeek({ ...fixtureWeek, number: 0.5 }).some((problem) => problem.includes('"number"'))).toBe(true)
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

  it('accepts a second video link and rejects a broken one', () => {
    const valid = structuredClone(fixtureWeek)
    valid.workouts[0]!.main.push({
      kind: 'exercise',
      id: 'press',
      name: 'Press',
      secondVideoUrl: 'https://www.youtube.com/shorts/99evyH71IWs',
    })
    expect(validateWeek(valid)).toEqual([])

    const broken = structuredClone(valid)
    broken.workouts[0]!.main[3] = { kind: 'exercise', id: 'press', name: 'Press', secondVideoUrl: 'youtube.com/x' }
    expect(validateWeek(broken).some((problem) => problem.includes('"videoUrl"'))).toBe(true)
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
      ['amrap', 1],
    ])
  })
})

describe('resolveActiveWeek', () => {
  const allWeeks = [
    { ...fixtureWeek, number: 3 },
    { ...fixtureWeek, number: 1 },
    { ...fixtureWeek, number: 2 },
  ]

  it('uses the athlete\'s chosen week when that week exists', () => {
    expect(resolveActiveWeek(allWeeks, 2)?.number).toBe(2)
  })

  it('defaults to week 1 when nothing is chosen or the choice does not exist', () => {
    expect(resolveActiveWeek(allWeeks, null)?.number).toBe(1)
    expect(resolveActiveWeek(allWeeks, 9)?.number).toBe(1)
  })

  it('returns null without weeks', () => {
    expect(resolveActiveWeek([], null)).toBeNull()
  })
})
