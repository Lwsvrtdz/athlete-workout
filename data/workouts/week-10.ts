import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 10,
  coachNotes: 'Week 10 of the mesocycle and 3rd week of Phase 3 (Fundamental Mastery & Controlled Loading).',
  originalMessage: `week 10 of mesocycle and 3rd week of phase 3(Fundamental Mastery & Controlled Loading)

Lunge and Push
3 sets of 10 reps

DB Reverse Lunge
https://www.youtube.com/shorts/i3TNJmnInI0
Neutral Grip  Cable Chest Press 
https://www.youtube.com/shorts/A12UEw70jio
Half-Kneeling  Cable Woodchop 
https://www.youtube.com/shorts/EzoMXce9M-k

Conditioning (EMOM - 12 Minutes, 3 Rounds Total):
Minute 1: 12 Weighted Glute Bridges (using a DB or small fixed barbell)
https://www.youtube.com/shorts/iOrJXNUH3to
Minute 2: 10–12 Bodyweight Inverted Rows (or Machine Lat Pulldown)
https://www.youtube.com/shorts/vZy_Eu_Z0WA
Minute 3: 12–15 Bodyweight Air Squats (Controlled, slow tempo)
https://www.youtube.com/shorts/dVjfUlXK93k
Minute 4: 6 Bird-Dog Static Holds per side (3-second pause per rep)
https://www.youtube.com/shorts/knsOPG88idk`,
  workouts: [
    {
      id: 'day-1',
      name: 'Lunge and Push',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'DB Reverse Lunge',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/i3TNJmnInI0',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Neutral Grip Cable Chest Press',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/A12UEw70jio',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Half-Kneeling Cable Woodchop',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/EzoMXce9M-k',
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
              videoUrl: 'https://www.youtube.com/shorts/iOrJXNUH3to',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Bodyweight Inverted Rows',
              reps: '10–12',
              instructions: 'Minute 2. Or Machine Lat Pulldown.',
              videoUrl: 'https://www.youtube.com/shorts/vZy_Eu_Z0WA',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bodyweight Air Squats',
              reps: '12–15',
              instructions: 'Minute 3. Controlled, slow tempo.',
              videoUrl: 'https://www.youtube.com/shorts/dVjfUlXK93k',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Bird-Dog Static Holds',
              reps: '6/side',
              instructions: 'Minute 4. 3-second pause per rep.',
              videoUrl: 'https://www.youtube.com/shorts/knsOPG88idk',
            },
          ],
        },
      ],
    },
  ],
})
