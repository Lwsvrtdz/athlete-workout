import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 8,
  coachNotes:
    'Week 8 (last week) of Phase 2 of the mesocycle builds a functional base tailored to the demands of the sport, improving movement quality and reducing injury risk without interfering with skill training.',
  originalMessage: `week 8(last week) of Phase 2 of the mesocycle builds a functional base tailored to 
the demands of the sport improving movement quality and  
reducing injury risk without interfering with skill training
Main Strength Block (3 sets of 10 reps 
Tempo: 3,1,1,1) rpe 8
3sets of 10reps



3 sets of 10 reps tempo is  5,1,1,1(except sa hold)
side plank dumbell rotation
https://www.youtube.com/shorts/q8Qq2X8OIIc
db lift chop 
https://www.youtube.com/shorts/q8Qq2X8OIIc
bear crawl holds( breathing is the reps)




review previous workout do this as part of the warm
Conditioning (EMOM - 12 Minutes, 3 Rounds Total):

as many reps as you can for 1 min. in 12mins. with no rest

4 sets tempo is 2,1,1,1
Minute 1: double db deadlift
https://www.youtube.com/shorts/9MCD64FSaGk

Minute 2: double db rows
https://www.youtube.com/shorts/z0rtLeSW5Cc

Minute3: floor leg raise 
https://www.youtube.com/shorts/2wUpI98Ix-k

Minute 4: double db hip trust 
https://www.youtube.com/shorts/61D_iI-mzYg`,
  workouts: [
    {
      id: 'day-1',
      name: 'Workout 1',
      warmup: [
        {
          kind: 'note',
          id: 'w1',
          text: 'Review previous workout; do this as part of the warm-up.',
        },
        {
          kind: 'group',
          id: 'w2',
          format: 'emom',
          title: 'Conditioning',
          duration: '12 min',
          rounds: 3,
          instructions: 'As many reps as you can for 1 min, in 12 mins, with no rest.',
          items: [
            {
              kind: 'exercise',
              id: 'w2a',
              name: 'Double DB deadlift',
              tempo: '2,1,1,1',
              instructions: 'Minute 1.',
              videoUrl: 'https://www.youtube.com/shorts/9MCD64FSaGk',
            },
            {
              kind: 'exercise',
              id: 'w2b',
              name: 'Double DB rows',
              tempo: '2,1,1,1',
              instructions: 'Minute 2.',
              videoUrl: 'https://www.youtube.com/shorts/z0rtLeSW5Cc',
            },
            {
              kind: 'exercise',
              id: 'w2c',
              name: 'Floor leg raise',
              tempo: '2,1,1,1',
              instructions: 'Minute 3.',
              videoUrl: 'https://www.youtube.com/shorts/2wUpI98Ix-k',
            },
            {
              kind: 'exercise',
              id: 'w2d',
              name: 'Double DB hip thrust',
              tempo: '2,1,1,1',
              instructions: 'Minute 4.',
              videoUrl: 'https://www.youtube.com/shorts/61D_iI-mzYg',
            },
          ],
        },
      ],
      main: [
        {
          kind: 'note',
          id: 'n1',
          text: 'Main Strength Block (3 sets of 10 reps, tempo 3,1,1,1) RPE 8.',
        },
        {
          kind: 'exercise',
          id: 'a',
          name: 'Side plank DB rotation',
          sets: 3,
          reps: 10,
          tempo: '5,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/q8Qq2X8OIIc',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'DB lift chop',
          sets: 3,
          reps: 10,
          tempo: '5,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/q8Qq2X8OIIc',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Bear crawl holds',
          sets: 3,
          reps: 10,
          instructions: 'Breathing is the reps.',
        },
      ],
    },
  ],
})
