import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 9,
  originalMessage: `Hinge andPull

3 sets of 8–10 reps
 tempo 2,1,1,1

double dumbbell deadlift
https://youtube.com/shorts/9MCD64FSaGk?si=Y2ivWWvInvVYK-j7

Dumbbell Cable Single-Arm Row with 
Rotation 
https://youtube.com/shorts/Ohs9r8f2EMg?si=CJf3Dt8J6Ypv7Thg

Hip Extension machine or use a band

https://youtube.com/shorts/1VVPI28EJLU?si=K9m-izgD3NZ-1H_1

https://youtube.com/shorts/sQCraMq0hcY?si=8QXsEBxD9MljyOjl


Conditioning (EMOM - 12 Minutes, 3 Rounds Total):
Minute 1: 12 Weighted Glute Bridges (using a DB or small fixed barbell)
https://youtube.com/shorts/iOrJXNUH3to?si=IH4Qf0TkwlwM_-Io
https://youtube.com/shorts/V7Z7RuVaBL0?si=wMz4f3Q4YprtsrNS

Minute 2: 10–12 Bodyweight Inverted Rows 
https://youtube.com/shorts/SmURWHO2v_k?si=5cyfk4_engzJbzm_

Minute 3: 12–15 Bodyweight Air Squats (Controlled, slow tempo)
https://youtube.com/shorts/eUy9DpornNI?si=6BTNx6_vMPV-sWPv

Minute 4: 6 Bird-Dog Static Holds per side (3-second pause per rep)
https://youtube.com/shorts/L91QMACdA6Q?si=2gSMkqxxkMpoJS_8
`,
  workouts: [
    {
      id: 'day-1',
      name: 'Hinge and Pull',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Double dumbbell deadlift',
          sets: 3,
          reps: '8–10',
          tempo: '2,1,1,1',
          videoUrl: 'https://youtube.com/shorts/9MCD64FSaGk?si=Y2ivWWvInvVYK-j7',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Dumbbell Cable Single-Arm Row with Rotation',
          sets: 3,
          reps: '8–10',
          tempo: '2,1,1,1',
          videoUrl: 'https://youtube.com/shorts/Ohs9r8f2EMg?si=CJf3Dt8J6Ypv7Thg',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Hip Extension machine or use a band',
          sets: 3,
          reps: '8–10',
          tempo: '2,1,1,1',
          videoUrl: 'https://youtube.com/shorts/1VVPI28EJLU?si=K9m-izgD3NZ-1H_1',
          secondVideoUrl: 'https://youtube.com/shorts/sQCraMq0hcY?si=8QXsEBxD9MljyOjl',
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
              name: 'Weighted Glute Bridges',
              reps: 12,
              instructions: 'Minute 1. Using a DB or small fixed barbell.',
              videoUrl: 'https://youtube.com/shorts/iOrJXNUH3to?si=IH4Qf0TkwlwM_-Io',
              secondVideoUrl: 'https://youtube.com/shorts/V7Z7RuVaBL0?si=wMz4f3Q4YprtsrNS',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Bodyweight Inverted Rows',
              reps: '10–12',
              instructions: 'Minute 2.',
              videoUrl: 'https://youtube.com/shorts/SmURWHO2v_k?si=5cyfk4_engzJbzm_',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bodyweight Air Squats',
              reps: '12–15',
              instructions: 'Minute 3. Controlled, slow tempo.',
              videoUrl: 'https://youtube.com/shorts/eUy9DpornNI?si=6BTNx6_vMPV-sWPv',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Bird-Dog Static Holds',
              reps: '6/side',
              instructions: 'Minute 4. 3-second pause per rep.',
              videoUrl: 'https://youtube.com/shorts/L91QMACdA6Q?si=2gSMkqxxkMpoJS_8',
            },
          ],
        },
      ],
    },
  ],
})
