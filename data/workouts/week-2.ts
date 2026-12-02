import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 2,
  coachNotes: '2nd week of learning the fundamentals.',
  originalMessage: `2nd week of learning the fundamentals
This weeks workload is anti rotation
3 sets of 10
Tempo is 2,1,1,1

Pallof press
https://youtube.com/shorts/bnpqMNtaBIA?si=t0SGliQ1YgTiGasM
Plankuse breathing as repetitions( 10 continues deep inhale and exhale)

Review previous workout through a circuit training to build muscular endurance and aerobic endunrance  6 sets of 6 reps without rest
Tempo is 1,1,1,1

Landmine squat bar only
https://youtu.be/G9RpZXJcg10?si=5Fit91lcXQ29Sx8J
Alternate toe touches
https://youtube.com/shorts/7ngOzaIBPJE?si=9UDY7VMHfDKxzOiS
Landmine 2 arm press bar only
https://youtube.com/shorts/DJweKcU86pg?si=huqlbtMjmrr2ElMO`,
  workouts: [
    {
      id: 'workout-1',
      name: 'Workout 1',
      main: [
        { kind: 'note', id: 'n1', text: "This week's workload is anti-rotation." },
        {
          kind: 'exercise',
          id: 'a',
          name: 'Pallof press',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://youtube.com/shorts/bnpqMNtaBIA?si=t0SGliQ1YgTiGasM',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Plank',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          instructions:
            'Use breathing as the repetitions (10 continuous deep inhales and exhales).',
        },
        {
          kind: 'group',
          id: 'c',
          format: 'circuit',
          rounds: 6,
          instructions:
            'Review the previous workout through circuit training to build muscular endurance and aerobic endurance. 6 sets of 6 reps, without rest.',
          items: [
            {
              kind: 'exercise',
              id: 'c1',
              name: 'Landmine squat',
              reps: 6,
              weight: 'bar only',
              tempo: '1,1,1,1',
              videoUrl: 'https://youtu.be/G9RpZXJcg10?si=5Fit91lcXQ29Sx8J',
            },
            {
              kind: 'exercise',
              id: 'c2',
              name: 'Alternate toe touches',
              reps: 6,
              tempo: '1,1,1,1',
              videoUrl: 'https://youtube.com/shorts/7ngOzaIBPJE?si=9UDY7VMHfDKxzOiS',
            },
            {
              kind: 'exercise',
              id: 'c3',
              name: 'Landmine 2 arm press',
              reps: 6,
              weight: 'bar only',
              tempo: '1,1,1,1',
              videoUrl: 'https://youtube.com/shorts/DJweKcU86pg?si=huqlbtMjmrr2ElMO',
            },
          ],
        },
      ],
    },
  ],
})
