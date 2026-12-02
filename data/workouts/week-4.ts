import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 4,
  originalMessage: `Last week of learning the fundamentals rotations and carry

a-j warm up 
after the warm up practice push, pull, squat and hinge using pbc 1 set of 10 reps(may videos back read nalang kayo)

3 sets of 10 reps tempo is 2,1,1,1 rpe 5

kneeling plate chop up
https://www.youtube.com/shorts/OKIIPHiew24
side plank db rotation
https://www.youtube.com/shorts/n_Lydep57Yc
suit case carry
https://www.youtube.com/shorts/iTjwbts8Djw

review last weeks workout through circuit training 
conditioning workout after the main workout is (AMRAP - 10 Minutes):

Complete as many rounds as possible at a steady, controlled pace:

10 reps high plank (use breathing as repitions
3s inhale then force exhale in 1s nalabas lahat ng co2 sa diaphragm nyo. Imagine nyo nag threshold runs kayo sa pag exhale)
https://www.youtube.com/shorts/Vx5Cf1lP3g0
8 reps db reverse lunge ( use 2pcs of 5kg)
https://www.youtube.com/shorts/i3TNJmnInI0
8 reps bear crawls (back and forth)
https://www.youtube.com/shorts/aVhdFy9gL-g`,
  workouts: [
    {
      id: 'day-1',
      name: 'Workout 1',
      main: [
        {
          kind: 'note',
          id: 'n1',
          text: "After the warm-up, practice push, pull, squat and hinge using a PVC pipe, 1 set of 10 reps. There are videos; review the most recent week's workout to find them.",
        },
        {
          kind: 'exercise',
          id: 'a',
          name: 'Kneeling plate chop up',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          rpe: '5',
          videoUrl: 'https://www.youtube.com/shorts/OKIIPHiew24',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Side plank DB rotation',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          rpe: '5',
          videoUrl: 'https://www.youtube.com/shorts/n_Lydep57Yc',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Suitcase carry',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          rpe: '5',
          videoUrl: 'https://www.youtube.com/shorts/iTjwbts8Djw',
        },
      ],
      finisher: [
        {
          kind: 'note',
          id: 'r',
          text: "Review last week's workout through circuit training.",
        },
        {
          kind: 'group',
          id: 'd',
          format: 'amrap',
          title: 'Conditioning',
          duration: '10 min',
          instructions: 'Conditioning after the main workout. Complete as many rounds as possible at a steady, controlled pace.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'High plank',
              reps: 10,
              instructions:
                'Use breathing as the reps: 3s inhale, then force exhale in 1s to release all the CO2 from your diaphragm. Imagine you are doing threshold runs on the exhale.',
              videoUrl: 'https://www.youtube.com/shorts/Vx5Cf1lP3g0',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'DB reverse lunge',
              reps: 8,
              weight: '2 pcs of 5kg',
              videoUrl: 'https://www.youtube.com/shorts/i3TNJmnInI0',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'Bear crawls',
              reps: 8,
              instructions: 'Back and forth.',
              videoUrl: 'https://www.youtube.com/shorts/aVhdFy9gL-g',
            },
          ],
        },
      ],
    },
  ],
})
