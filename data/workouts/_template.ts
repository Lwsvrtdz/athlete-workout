// TEMPLATE ONLY - not registered (file name does not match `week-<number>.ts`).
// Copy to `week-<number>.ts` and replace everything with the coach's real workout.
// Every field except ids, names and `main` is optional: omit what the coach did not write.
import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 0,
  // block: 'Block name as written',
  // startDate: '2026-01-05', // only if the coach gave dates
  // endDate: '2026-01-11',
  // coachNotes: 'Week-level notes, verbatim',
  // originalMessage: 'The full Messenger message, verbatim',
  workouts: [
    {
      id: 'day-1',
      name: 'Workout name',
      day: 'Day 1',
      category: 'strength',
      // instructions: 'Workout-level instructions, verbatim',
      // coachNotes: 'Workout-level coach notes, verbatim',
      warmup: [{ kind: 'note', id: 'w1', text: 'Warm-up line, verbatim' }],
      main: [
        // Standalone exercise. `reps`, `weight` and the rest stay as written.
        { kind: 'exercise', id: 'a', name: 'Exercise', sets: 4, reps: 8, weight: '60 kg', rest: '90s' },
        // Prescription that changes per set
        {
          kind: 'exercise',
          id: 'b',
          name: 'Ramping exercise',
          perSet: [
            { reps: 5, weight: '50 kg' },
            { reps: 3, weight: '60 kg' },
          ],
        },
        // Superset: items inherit the group's `sets`
        {
          kind: 'group',
          id: 'c',
          format: 'superset',
          title: 'C1/C2',
          sets: 3,
          items: [
            { kind: 'exercise', id: 'c1', name: 'Exercise C1', reps: 10 },
            { kind: 'exercise', id: 'c2', name: 'Exercise C2', reps: 12 },
          ],
        },
        // Circuit / AMRAP / EMOM / for-time: tracked as one unit
        {
          kind: 'group',
          id: 'd',
          format: 'amrap',
          title: 'AMRAP',
          duration: '10 min',
          items: [{ kind: 'exercise', id: 'd1', name: 'Exercise D1', reps: 10 }],
        },
        // Distance / duration based work
        { kind: 'exercise', id: 'e', name: 'Easy run', distance: '5 km', rpe: '6' },
      ],
      // finisher: [...],
      // cooldown: [...],
    },
  ],
})
