import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 9.5,
  originalMessage: `good morning Squat and Anti-Rotation
3 sets of 10 reps tempo : 2,1,1,1

double db Goblet Squat(use 2pcs of 10kgs)
https://www.youtube.com/shorts/P9gOoqgHpEE
Cable Pallof Press 
https://www.youtube.com/shorts/4Q8B14FfP7A
https://www.youtube.com/shorts/99evyH71IWs
Step-Ups (use 2pcs of 7.5kg)
https://www.youtube.com/shorts/P9gOoqgHpEE

Conditioning (AMRAP - 10 Minutes):

Complete as many rounds as possible at a steady, controlled pace:
8 reps DB Deadlifts
 https://www.youtube.com/shorts/fW8-0VV13w4
8 reps Cable Single-Arm Rows per side 
https://www.youtube.com/shorts/KFD5ww73cdc
10 reps Bodyweight Reverse Lunges 
https://www.youtube.com/watch?v=OX0fKkaY6_c
10 reps Controlled Deadbugs 
https://www.youtube.com/shorts/zWxchGH-YKM`,
  workouts: [
    {
      id: 'day-1',
      name: 'Squat and Anti-Rotation',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Double DB Goblet Squat',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          weight: '2 pcs of 10 kg',
          videoUrl: 'https://www.youtube.com/shorts/P9gOoqgHpEE',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Cable Pallof Press',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/4Q8B14FfP7A',
          secondVideoUrl: 'https://www.youtube.com/shorts/99evyH71IWs',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Step-Ups',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          weight: '2 pcs of 7.5 kg',
          videoUrl: 'https://www.youtube.com/shorts/P9gOoqgHpEE',
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'd',
          format: 'amrap',
          title: 'Conditioning',
          duration: '10 min',
          instructions: 'Complete as many rounds as possible at a steady, controlled pace.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'DB Deadlifts',
              reps: 8,
              videoUrl: 'https://www.youtube.com/shorts/fW8-0VV13w4',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Cable Single-Arm Rows',
              reps: '8/side',
              videoUrl: 'https://www.youtube.com/shorts/KFD5ww73cdc',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bodyweight Reverse Lunges',
              reps: 10,
              videoUrl: 'https://www.youtube.com/watch?v=OX0fKkaY6_c',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Controlled Deadbugs',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/zWxchGH-YKM',
            },
          ],
        },
      ],
    },
  ],
})
