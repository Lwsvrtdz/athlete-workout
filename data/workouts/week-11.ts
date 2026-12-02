import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 11,
  coachNotes: 'Week 11 of the mesocycle and 4th week of Phase 3.',
  originalMessage: `week 11 of mesocycle and 4th week of phase 3

Hinge & Rotation
 Strength Focus (3 sets of 10 reps):

 Single-DB Suitcase Deadlift
https://www.youtube.com/shorts/YVUVNwO5P8k

Cable Rotational Row/Chop (Controlled rotation)
https://www.youtube.com/shorts/Rcq3KjEgrjA
 Standing Cable Hip Abductions
https://www.youtube.com/shorts/Q08rMkanmtc

Conditioning (AMRAP - 12 Minutes):
As many quality rounds as possible:

8 Dual DB / Fixed Barbell Front Squats(bar only)
https://www.youtube.com/shorts/QY1R4ycPyR8
8 DB Incline Press 
https://www.youtube.com/shorts/G1mCi5idEbk
6 Bodyweight Side Plank Hip Dips per side
Bodyweight Side Plank Hip Dips per side
10 Lateral Monster Walks (no bands)
https://www.youtube.com/shorts/uA9zEX3gL8U`,
  workouts: [
    {
      id: 'day-1',
      name: 'Hinge & Rotation',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Single-DB Suitcase Deadlift',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/YVUVNwO5P8k',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Cable Rotational Row/Chop',
          sets: 3,
          reps: 10,
          instructions: 'Controlled rotation.',
          videoUrl: 'https://www.youtube.com/shorts/Rcq3KjEgrjA',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Standing Cable Hip Abductions',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/Q08rMkanmtc',
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'd',
          format: 'amrap',
          title: 'Conditioning',
          duration: '12 min',
          instructions: 'As many quality rounds as possible.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'Dual DB / Fixed Barbell Front Squats',
              reps: 8,
              instructions: 'Bar only.',
              videoUrl: 'https://www.youtube.com/shorts/QY1R4ycPyR8',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'DB Incline Press',
              reps: 8,
              videoUrl: 'https://www.youtube.com/shorts/G1mCi5idEbk',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bodyweight Side Plank Hip Dips',
              reps: '6/side',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Lateral Monster Walks',
              reps: 10,
              instructions: 'No bands.',
              videoUrl: 'https://www.youtube.com/shorts/uA9zEX3gL8U',
            },
          ],
        },
      ],
    },
  ],
})
