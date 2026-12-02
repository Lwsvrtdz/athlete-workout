import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 5,
  originalMessage: `3 sets of 10 reps
tempo is 2,1,1,1,1

pallof press
https://www.youtube.com/shorts/99evyH71IWs
shoulder press
https://www.youtube.com/shorts/_5iW6kCwEJc
db flat press
https://www.youtube.com/shorts/NubSSALIqsU

Conditioning 
review previous workout
after the main workout

db deadlift
https://www.youtube.com/shorts/9MCD64FSaGk
bear crawl yung count nito 5 lang back and fort
https://www.youtube.com/shorts/aVhdFy9gL-g
db rows
https://www.youtube.com/shorts/IOOLhrkN_NI
leg raises
https://www.youtube.com/shorts/2wUpI98Ix-k

10 reps each for every 2 mins finish the FF
movements the faster you  finish, the longer
you rest`,
  workouts: [
    {
      id: 'day-1',
      name: 'Workout 1',
      main: [
        {
          kind: 'exercise',
          id: 'a',
          name: 'Pallof press',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/99evyH71IWs',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Shoulder press',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/_5iW6kCwEJc',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'DB flat press',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/NubSSALIqsU',
        },
      ],
      finisher: [
        {
          kind: 'note',
          id: 'r',
          text: 'Review previous workout.',
        },
        {
          kind: 'group',
          id: 'd',
          format: 'emom',
          title: 'Conditioning',
          instructions:
            'Every 2 minutes, 10 reps each. Finish the following movements; the faster you finish, the longer you rest.',
          items: [
            {
              kind: 'exercise',
              id: 'd1',
              name: 'DB deadlift',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/9MCD64FSaGk',
            },
            {
              kind: 'exercise',
              id: 'd2',
              name: 'Bear crawl',
              reps: 5,
              instructions: 'Back and forth.',
              videoUrl: 'https://www.youtube.com/shorts/aVhdFy9gL-g',
            },
            {
              kind: 'exercise',
              id: 'd3',
              name: 'DB rows',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/IOOLhrkN_NI',
            },
            {
              kind: 'exercise',
              id: 'd4',
              name: 'Leg raises',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/2wUpI98Ix-k',
            },
          ],
        },
      ],
    },
  ],
})
