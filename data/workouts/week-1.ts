import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 1,
  originalMessage: `landmine squats 8 reps
https://www.youtube.com/shorts/OTGC3Yj_LVQ
landmine shoulder press 10 reps
https://www.youtube.com/shorts/DJweKcU86pg
dumbbell rows 10 reps
https://www.youtube.com/watch?v=5PoEksoJNaw
dumbbell deadlift 6 reps
https://www.youtube.com/shorts/hu3jRvTc_po

ngayon bakit within 3 mins yung matitira sa 3 mins yan yung magiging rest nyo per set then gawin nyo ng 6 sets`,
  workouts: [
    {
      id: 'workout-1',
      name: 'Workout 1',
      main: [
        {
          kind: 'group',
          id: 'a',
          format: 'circuit',
          rounds: 6,
          instructions:
            'Complete each set within 3 minutes. Whatever time is left of the 3 minutes is your rest for that set. Do 6 sets.',
          items: [
            {
              kind: 'exercise',
              id: 'a1',
              name: 'Landmine squats',
              reps: 8,
              videoUrl: 'https://www.youtube.com/shorts/OTGC3Yj_LVQ',
            },
            {
              kind: 'exercise',
              id: 'a2',
              name: 'Landmine shoulder press',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/DJweKcU86pg',
            },
            {
              kind: 'exercise',
              id: 'a3',
              name: 'Dumbbell rows',
              reps: 10,
              videoUrl: 'https://www.youtube.com/watch?v=5PoEksoJNaw',
            },
            { 
              kind: 'exercise',
              id: 'a4',
              name: 'Dumbbell deadlift',
              reps: 6,
              videoUrl: 'https://www.youtube.com/shorts/hu3jRvTc_po',
            },
          ],
        },
      ],
    },
  ],
})
