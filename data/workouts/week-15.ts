import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 15,
  coachNotes:
    'Week 15 of the periodization cycle — last week of Month 4 / Phase 4 of the mesocycle (expands multi-planar load control and core anti-rotation, targeting glute drive to enhance running economy and hip stability under fatigue).',
  originalMessage: `this is week 15 of our periodization cycle the last week of our Month 4/Phase 4 of the mesocycle (expands multi-planar load control and core anti-rotation, 
targeting glute drive to enhance running economy and hip stability under fatigue)

Week 5: Squat & Push 
Strength Focus (3 sets of 10 reps): 
Fixed Barbell Front Squat(20kg) or Dual DB Front Rack Squat (2pcs of  10kgs)
https://www.youtube.com/shorts/h2Q76V41ZAE
https://www.youtube.com/shorts/0hw86JiWjCM

Neutral-Grip DB Incline Press 
https://www.youtube.com/shorts/ahsj63q5R2Y

Cable Face Pulls
https://www.youtube.com/shorts/vQCi5Xzhoyw 

Conditioning (Strength Fartlek – 10 Minutes Continuous): 
1 Min Moderate: Bodyweight Walking Lunges 
https://www.youtube.com/watch?v=tQNktxPkSeE

30 Sec Recovery: Static Bodyweight Glute Bridge Hold 
https://www.youtube.com/shorts/PnttCYHhyis

1 Min Moderate: Cable High Rows 
https://www.youtube.com/shorts/xEwPjHcqurs

30 Sec Recovery: Inchworms (Walk out to plank, hold 2s, walk back)
https://www.youtube.com/shorts/7jeW4v_oaes`,
  workouts: [
    {
      id: 'day-1',
      name: 'Squat & Push',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Fixed Barbell Front Squat or Dual DB Front Rack Squat',
          sets: 3,
          reps: 10,
          weight: '20 kg bar, or 2 pcs of 10 kg',
          videoUrl: 'https://www.youtube.com/shorts/h2Q76V41ZAE',
          secondVideoUrl: 'https://www.youtube.com/shorts/0hw86JiWjCM',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Neutral-Grip DB Incline Press',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/ahsj63q5R2Y',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Cable Face Pulls',
          sets: 3,
          reps: 10,
          videoUrl: 'https://www.youtube.com/shorts/vQCi5Xzhoyw',
        },
      ],
      finisher: [
        {
          kind: 'group',
          id: 'd',
          format: 'circuit',
          title: 'Conditioning (Strength Fartlek)',
          duration: '10 min continuous',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'Bodyweight Walking Lunges',
              duration: '1 minute',
              instructions: 'Moderate.',
              videoUrl: 'https://www.youtube.com/watch?v=tQNktxPkSeE',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Static Bodyweight Glute Bridge Hold',
              duration: '30 seconds',
              instructions: 'Recovery.',
              videoUrl: 'https://www.youtube.com/shorts/PnttCYHhyis',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Cable High Rows',
              duration: '1 minute',
              instructions: 'Moderate.',
              videoUrl: 'https://www.youtube.com/shorts/xEwPjHcqurs',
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
