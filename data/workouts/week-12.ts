import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 12,
  originalMessage: `Week 12 : Lunge & Pull
Strength Focus (3 sets of 8 reps/side):
DB Walking Lunges
https://www.youtube.com/shorts/mWnmd5ZVcFw 
 Kinesis Cable Single-Arm High Row 
https://www.youtube.com/shorts/XCtnIs0YAZs
 Single-Leg Calf Raises off a step
https://www.youtube.com/shorts/wZfr_svtSr0



Conditioning (HIIT Tabata Style - 16 Minutes Total / 4 Rounds):
Perform 40 seconds of work followed by 20 seconds of rest at each station:
Station 1: Single-DB Suitcase Deadlifts 
https://www.youtube.com/shorts/Um7HPVPWRhM
Station 2: Kinesis Cable Rotational Rows 
https://www.youtube.com/shorts/JQ0CTMKm5UA
Station 3: Bodyweight Air Squats to Calf Raise
https://www.youtube.com/shorts/NI4IQfbFtUU
Station 4: High Plank with Alternating Shoulder Taps
https://www.youtube.com/shorts/sleParFUUpo`,
  workouts: [
    {
      id: 'day-1',
      name: 'Lunge & Pull',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'DB Walking Lunges',
          sets: 3,
          reps: '8/side',
          videoUrl: 'https://www.youtube.com/shorts/mWnmd5ZVcFw',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Kinesis Cable Single-Arm High Row',
          sets: 3,
          reps: '8/side',
          videoUrl: 'https://www.youtube.com/shorts/XCtnIs0YAZs',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Single-Leg Calf Raises off a step',
          sets: 3,
          reps: '8/side',
          videoUrl: 'https://www.youtube.com/shorts/wZfr_svtSr0',
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'd',
          format: 'circuit',
          title: 'Conditioning (HIIT Tabata Style)',
          duration: '16 min',
          rounds: 4,
          rest: '20 seconds',
          instructions: 'Perform 40 seconds of work followed by 20 seconds of rest at each station.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'Single-DB Suitcase Deadlifts',
              duration: '40 seconds',
              instructions: 'Station 1.',
              videoUrl: 'https://www.youtube.com/shorts/Um7HPVPWRhM',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Kinesis Cable Rotational Rows',
              duration: '40 seconds',
              instructions: 'Station 2.',
              videoUrl: 'https://www.youtube.com/shorts/JQ0CTMKm5UA',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bodyweight Air Squats to Calf Raise',
              duration: '40 seconds',
              instructions: 'Station 3.',
              videoUrl: 'https://www.youtube.com/shorts/NI4IQfbFtUU',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'High Plank with Alternating Shoulder Taps',
              duration: '40 seconds',
              instructions: 'Station 4.',
              videoUrl: 'https://www.youtube.com/shorts/sleParFUUpo',
            },
          ],
        },
      ],
    },
  ],
})
