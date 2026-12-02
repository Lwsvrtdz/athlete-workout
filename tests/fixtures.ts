import type { TrainingWeek } from '../types/workout'
import { defineWeek } from '../utils/workout'

export const fixtureWeek: TrainingWeek = defineWeek({
  number: 3,
  block: 'Test block',
  startDate: '2026-01-05',
  endDate: '2026-01-11',
  workouts: [
    {
      id: 'day-1',
      name: 'Lower',
      day: 'Day 1',
      category: 'strength',
      warmup: [{ kind: 'note', id: 'w1', text: 'Easy bike' }],
      main: [
        { kind: 'exercise', id: 'squat', name: 'Squat', sets: 4, reps: 8, weight: '60 kg' },
        {
          kind: 'exercise',
          id: 'ramp',
          name: 'Deadlift',
          perSet: [
            { reps: 5, weight: '80 kg' },
            { reps: 3, weight: '100 kg' },
          ],
        },
        {
          kind: 'group',
          id: 'ss',
          format: 'superset',
          sets: 3,
          items: [
            { kind: 'exercise', id: 'ss1', name: 'Lunge', reps: 10 },
            { kind: 'exercise', id: 'ss2', name: 'Row', reps: 12 },
          ],
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'amrap',
          format: 'amrap',
          duration: '8 min',
          items: [{ kind: 'exercise', id: 'amrap1', name: 'Burpee', reps: 10 }],
        },
      ],
    },
    {
      id: 'day-2',
      name: 'Run',
      day: 'Day 2',
      category: 'running',
      main: [{ kind: 'exercise', id: 'run', name: 'Easy run', distance: '5 km' }],
    },
  ],
})
