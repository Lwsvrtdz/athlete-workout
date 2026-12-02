import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 7,
  originalMessage: `hinge and pull 
3 sets of 10 reps tempo is 2,1,1,1
double db deadlift
https://www.youtube.com/shorts/9MCD64FSaGk
double db rows
https://www.youtube.com/shorts/z0rtLeSW5Cc
weighted glute bridge
 https://www.youtube.com/shorts/eXoSZqLFvOA
single arm Isometric walk
https://www.youtube.com/shorts/SthB3QNjUOU

conditioning from previous workout
as many sets as you can for 10mins with no rest
tempo is 1,1,1,1

10 reps standing db shoulder press
https://www.youtube.com/shorts/wO0l5jW2NtQ
10 reps plank (use breathing as reps)
https://www.youtube.com/shorts/xe2MXatLTUw
10 reps db floor press
https://www.youtube.com/shorts/Ye5-fuRryec`,
  workouts: [
    {
      id: 'day-1',
      name: 'Workout 1',
      main: [
        {
          kind: 'note',
          id: 'n1',
          text: 'Hinge and pull.',
        },
        {
          kind: 'exercise',
          id: 'a',
          name: 'Double DB deadlift',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/9MCD64FSaGk',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Double DB rows',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/z0rtLeSW5Cc',
        },
        {
          kind: 'exercise',
          id: 'c',
          name: 'Weighted glute bridge',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/eXoSZqLFvOA',
        },
        {
          kind: 'exercise',
          id: 'd',
          name: 'Single arm isometric walk',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/SthB3QNjUOU',
        },
        {
          kind: 'group',
          id: 'e',
          format: 'amrap',
          title: 'Conditioning from previous workout',
          duration: '10 min',
          instructions: 'As many sets as you can for 10 mins with no rest.',
          items: [
            {
              kind: 'exercise',
              id: 'e1',
              name: 'Standing DB shoulder press',
              reps: 10,
              tempo: '1,1,1,1',
              videoUrl: 'https://www.youtube.com/shorts/wO0l5jW2NtQ',
            },
            {
              kind: 'exercise',
              id: 'e2',
              name: 'Plank',
              reps: 10,
              tempo: '1,1,1,1',
              instructions: 'Use breathing as the reps.',
              videoUrl: 'https://www.youtube.com/shorts/xe2MXatLTUw',
            },
            {
              kind: 'exercise',
              id: 'e3',
              name: 'DB floor press',
              reps: 10,
              tempo: '1,1,1,1',
              videoUrl: 'https://www.youtube.com/shorts/Ye5-fuRryec',
            },
          ],
        },
      ],
    },
  ],
})
