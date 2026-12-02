import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 14,
  originalMessage: `Hinge & Vertical Pull
 Strength Focus (3 sets of 8–10 reps, tempo 2,1,1,1):

Single-Leg DB Romanian Deadlift use 15kg
https://www.youtube.com/shorts/R_fJ6H3FlVw
Cable High Pulldown / Lat Pulldown
https://www.youtube.com/shorts/JmCzAY-2PcY
DB Farmers Carry (30-second timed carry)
use 2 pcs of 17kg db
https://www.youtube.com/shorts/8S0QPh1fDWg

● Conditioning (EMOM – 12 Minutes, 3 Rounds Total): 
○ Minute 1: 8 Single-Arm DB Floor Presses per arm 
https://www.youtube.com/shorts/y477pOZ_fNM
○ Minute 2: 10 Tall Kneeling Cable Pallof Presses 
https://www.youtube.com/shorts/7ASRGAYA4eg
○ Minute 3: 12 Bodyweight Good Mornings 
https://www.youtube.com/shorts/Nyz0imyBu2Q
○ Minute 4: 15 Standing Bodyweight Calf Raises 
https://www.youtube.com/watch?v=Uyg2QR1WAq8`,
  workouts: [
    {
      id: 'day-1',
      name: 'Hinge & Vertical Pull',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Single-Leg DB Romanian Deadlift',
          sets: 3,
          reps: '8–10',
          tempo: '2,1,1,1',
          weight: '15 kg',
          videoUrl: 'https://www.youtube.com/shorts/R_fJ6H3FlVw',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Cable High Pulldown / Lat Pulldown',
          sets: 3,
          reps: '8–10',
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/JmCzAY-2PcY',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'DB Farmers Carry',
          sets: 3,
          duration: '30 seconds',
          weight: '2 pcs of 17 kg DB',
          instructions: '30-second timed carry.',
          videoUrl: 'https://www.youtube.com/shorts/8S0QPh1fDWg',
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'd',
          format: 'emom',
          title: 'Conditioning',
          duration: '12 min',
          rounds: 3,
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'Single-Arm DB Floor Presses',
              reps: '8/arm',
              instructions: 'Minute 1.',
              videoUrl: 'https://www.youtube.com/shorts/y477pOZ_fNM',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Tall Kneeling Cable Pallof Presses',
              reps: 10,
              instructions: 'Minute 2.',
              videoUrl: 'https://www.youtube.com/shorts/7ASRGAYA4eg',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bodyweight Good Mornings',
              reps: 12,
              instructions: 'Minute 3.',
              videoUrl: 'https://www.youtube.com/shorts/Nyz0imyBu2Q',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Standing Bodyweight Calf Raises',
              reps: 15,
              instructions: 'Minute 4.',
              videoUrl: 'https://www.youtube.com/watch?v=Uyg2QR1WAq8',
            },
          ],
        },
      ],
    },
  ],
})
