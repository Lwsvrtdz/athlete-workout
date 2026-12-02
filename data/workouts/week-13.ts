import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 13,
  originalMessage: `Week 13: Push & Anti-Rotation 
● Strength Focus (3 sets of 10 reps): 

○ Single-Arm DB Floor Press (Left shoulder protection) 
https://www.youtube.com/shorts/y477pOZ_fNM
○ Tal Kneeling Cable Palof Press 
https://www.youtube.com/shorts/7ASRGAYA4eg
○ DB Step-ups (Lateral angle) 
https://www.youtube.com/shorts/nh0DQ04vpaY
● Conditioning (Strength Fartlek - 10 Minutes Continuous): 
○ 1 Minute Moderate: DB Walking Lunges  
https://www.youtube.com/shorts/mWnmd5ZVcFw
○ 30 Seconds Recovery: Static Bodyweight Glute Bridge Hold 
https://www.youtube.com/shorts/bf7MS2rtfIg
○ 1 Minute Moderate Cable High Rows 
https://www.youtube.com/shorts/8g4zFoiyo0w
○ 30 Seconds Recovery: Inchworms (Walk out to plank, hold 2s, walk back) 
https://www.youtube.com/shorts/7jeW4v_oaes
○ (Repeat for 4 total rounds)`,
  workouts: [
    {
      id: 'day-1',
      name: 'Push & Anti-Rotation',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Single-Arm DB Floor Press',
          sets: 3,
          reps: 10,
          instructions: 'Left shoulder protection.',
          videoUrl: 'https://www.youtube.com/shorts/y477pOZ_fNM',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Tall Kneeling Cable Pallof Press',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/7ASRGAYA4eg',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'DB Step-ups',
          sets: 3,
          reps: 10,
          instructions: 'Lateral angle.',
          videoUrl: 'https://www.youtube.com/shorts/nh0DQ04vpaY',
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'd',
          format: 'circuit',
          title: 'Conditioning (Strength Fartlek)',
          duration: '10 min continuous',
          rounds: 4,
          instructions: 'Repeat for 4 total rounds.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'DB Walking Lunges',
              duration: '1 minute',
              instructions: 'Moderate.',
              videoUrl: 'https://www.youtube.com/shorts/mWnmd5ZVcFw',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Static Bodyweight Glute Bridge Hold',
              duration: '30 seconds',
              instructions: 'Recovery.',
              videoUrl: 'https://www.youtube.com/shorts/bf7MS2rtfIg',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Cable High Rows',
              duration: '1 minute',
              instructions: 'Moderate.',
              videoUrl: 'https://www.youtube.com/shorts/8g4zFoiyo0w',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Inchworms',
              duration: '30 seconds',
              instructions: 'Recovery. Walk out to plank, hold 2s, walk back.',
              videoUrl: 'https://www.youtube.com/shorts/7jeW4v_oaes',
            },
          ],
        },
      ],
    },
  ],
})
