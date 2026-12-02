import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 6,
  originalMessage: `Main Strength Block (3 sets of 10 reps 
Tempo: 3,1,1,1)

Standing Pallof Press cable/band 
https://www.youtube.com/shorts/4Q8B14FfP7A
https://www.youtube.com/shorts/99evyH71IWs

Dumbbell Overhead / Shoulder Press
https://www.youtube.com/shorts/wO0l5jW2NtQ
Dumbbell Flat press
https://www.youtube.com/shorts/o7TvO377OqA

Integrated Stabilizer Block (2 sets)

Bottoms-Up KB/db Overhead Carry use steps for reps (10 reps)
https://www.youtube.com/shorts/wtBDkYRHlr4 

Single-Leg Balance use breathing for reps (reps)
https://www.youtube.com/shorts/oe_tvZNzOGk

Every 2 minutes, perform 10 reps of each movement. Rest with whatever time remains in the 2-minute window. Repeat for 3 rounds.

DB Deadlift: 6 reps
https://www.youtube.com/shorts/fW8-0VV13w4
Bear Crawl: 6 reps back and forth
https://www.youtube.com/shorts/aVhdFy9gL-g
DB Rows: 6 reps
https://www.youtube.com/shorts/z0rtLeSW5Cc
lying Leg Raises: 6 repshttps://www.youtube.com/shorts/FijNSgahpz0`,
  workouts: [
    {
      id: 'day-1',
      name: 'Workout 1',
      main: [
        {
          kind: 'note',
          id: 'n1',
          text: 'Main Strength Block: 3 sets of 10 reps, tempo 3,1,1,1.',
        },
        {
          kind: 'exercise',
          id: 'a',
          name: 'Standing Pallof Press (cable/band)',
          sets: 3,
          reps: 10,
          tempo: '3,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/4Q8B14FfP7A',
          secondVideoUrl: 'https://www.youtube.com/shorts/99evyH71IWs',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Dumbbell Overhead / Shoulder Press',
          sets: 3,
          reps: 10,
          tempo: '3,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/wO0l5jW2NtQ',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Dumbbell Flat Press',
          sets: 3,
          reps: 10,
          tempo: '3,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/o7TvO377OqA',
        },
        {
          kind: 'note',
          id: 'n2',
          text: 'Integrated Stabilizer Block (2 sets)',
        },
        {
          kind: 'group',
          id: 'd',
          format: 'emom',
          title: 'Integrated Stabilizer',
          rounds: 3,
          instructions:
            'Every 2 minutes, perform 10 reps of each movement. Rest with whatever time remains in the 2-minute window. Repeat for 3 rounds.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'Bottoms-Up KB/db Overhead Carry',
              reps: 10,
              instructions: 'Use steps for reps.',
              videoUrl: 'https://www.youtube.com/shorts/wtBDkYRHlr4',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Single-Leg Balance',
              instructions: 'Use breathing for reps.',
              videoUrl: 'https://www.youtube.com/shorts/oe_tvZNzOGk',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'e1',
          name: 'DB Deadlift',
          reps: 6,
          videoUrl: 'https://www.youtube.com/shorts/fW8-0VV13w4',
        },
        {
          kind: 'exercise',
          id: 'e2',
          name: 'Bear Crawl',
          reps: 6,
          instructions: 'Back and forth.',
          videoUrl: 'https://www.youtube.com/shorts/aVhdFy9gL-g',
        },
        {
          kind: 'exercise',
          id: 'e3',
          name: 'DB Rows',
          reps: 6,
          videoUrl: 'https://www.youtube.com/shorts/z0rtLeSW5Cc',
        },
        {
          kind: 'exercise',
          id: 'e4',
          name: 'Lying Leg Raises',
          reps: 6,
          videoUrl: 'https://www.youtube.com/shorts/FijNSgahpz0',
        },
      ],
    },
  ],
})
