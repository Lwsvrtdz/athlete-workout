import { defineWeek } from '../../utils/workout'

export default defineWeek({
  number: 3,
  originalMessage: `a-j warm up 
after the warm up practice push, pull, squat and hinge using pbc(may videos back read nalang kayo)

lunges vs splits squats

3 sets of 10 reps
tempo is 2,1,1,1

alternate lunges
https://www.youtube.com/shorts/2l2OpnbRqns
split squats
https://www.youtube.com/shorts/hYNhUFqT0IM
kita nyo diperensya pag lunge sa harapan lang mag extend pag split squat sa likod lang.

conditioning as many sets as  you can under 12 mins 
10 reps plank (use breathing as reps)
https://www.youtube.com/shorts/xe2MXatLTUw
10 reps plank ups https://www.youtube.com/shorts/exls552um6o
10 reps mountain climbers(no power)
https://www.youtube.com/shorts/unaph55D7w4
1o reps plank raises
https://www.youtube.com/shorts/pIa3A6NifA8`,
  workouts: [
    {
      id: 'day-1',
      name: 'Workout 1',
      main: [
        {
          kind: 'note',
          id: 'n1',
          text: 'After the warm-up, practice push, pull, squat and hinge using a PVC pipe. There are videos; refer to the most recent week\'s workout, where they are attached.',
        },
        {
          kind: 'exercise',
          id: 'a',
          name: 'Alternate lunges',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/2l2OpnbRqns',
        },
        {
          kind: 'exercise',
          id: 'b',
          name: 'Split squats',
          sets: 3,
          reps: 10,
          tempo: '2,1,1,1',
          videoUrl: 'https://www.youtube.com/shorts/hYNhUFqT0IM',
        },
        {
          kind: 'note',
          id: 'n2',
          text: 'You can see the difference: for the lunge, extend only to the front; for the split squat, extend only to the back.',
        },
        {
          kind: 'group',
          id: 'c',
          format: 'amrap',
          title: 'Conditioning',
          duration: '12 min',
          instructions: 'As many sets as you can under 12 mins.',
          items: [
            {
              kind: 'exercise',
              id: 'c1',
              name: 'Plank',
              reps: 10,
              instructions: 'Use breathing as the reps.',
              videoUrl: 'https://www.youtube.com/shorts/xe2MXatLTUw',
            },
            {
              kind: 'exercise',
              id: 'c2',
              name: 'Plank ups',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/exls552um6o',
            },
            {
              kind: 'exercise',
              id: 'c3',
              name: 'Mountain climbers',
              reps: 10,
              instructions: 'No power.',
              videoUrl: 'https://www.youtube.com/shorts/unaph55D7w4',
            },
            {
              kind: 'exercise',
              id: 'c4',
              name: 'Plank raises',
              reps: 10,
              videoUrl: 'https://www.youtube.com/shorts/pIa3A6NifA8',
            },
          ],
        },
      ],
    },
  ],
})
