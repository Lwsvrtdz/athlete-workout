export type WorkoutCategory =
  | 'strength'
  | 'running'
  | 'conditioning'
  | 'mobility'
  | 'hybrid'
  | 'other'

export interface SetPrescription {
  reps?: string | number
  weight?: string
  distance?: string
  duration?: string
  rest?: string
  tempo?: string
  rpe?: string
  note?: string
}

export interface Exercise {
  kind: 'exercise'
  /** Stable id, unique within the workout. Progress is stored against it, so never reuse or renumber. */
  id: string
  name: string
  sets?: number
  /** Kept as written by the coach: 8, "8-10", "AMRAP", "8/side" */
  reps?: string | number
  /** Kept as written: "60 kg", "bodyweight", "70% 1RM" */
  weight?: string
  distance?: string
  duration?: string
  rest?: string
  tempo?: string
  rpe?: string
  /** Use when the prescription differs between sets (ramping, drop sets, ...). One entry per set. */
  perSet?: SetPrescription[]
  instructions?: string
  /** Demo video (YouTube etc.) exactly as the coach shared it. */
  videoUrl?: string
  /** A second demo for the same exercise, e.g. the band version next to the cable one. */
  secondVideoUrl?: string
  /** Coach's exact wording for this line when it does not map cleanly onto the fields above. */
  original?: string
}

export type GroupFormat = 'superset' | 'circuit' | 'amrap' | 'emom' | 'for-time' | 'other'

export interface ExerciseGroup {
  kind: 'group'
  /** Stable id, unique within the workout. */
  id: string
  format: GroupFormat
  /** Label as written, e.g. "A1/A2", "Finisher", "Chipper" */
  title?: string
  /** Superset sets. Items without their own `sets` inherit this. */
  sets?: number
  rounds?: number
  duration?: string
  rest?: string
  instructions?: string
  items: Exercise[]
}

/** Free-text instruction that sits in the workout sequence (e.g. "5 min easy jog"). */
export interface NoteBlock {
  kind: 'note'
  id: string
  text: string
}

export type WorkoutBlock = Exercise | ExerciseGroup | NoteBlock

export interface Workout {
  /** Stable id, unique within the week, e.g. "day-1". */
  id: string
  name: string
  /** Training day as written: "Day 1", "Monday" */
  day?: string
  category?: WorkoutCategory
  /** How many times the workout is done in the week. Defaults to 2 (see `sessionsFor`). */
  sessions?: number
  instructions?: string
  warmup?: WorkoutBlock[]
  main: WorkoutBlock[]
  finisher?: WorkoutBlock[]
  cooldown?: WorkoutBlock[]
  coachNotes?: string
}

export interface TrainingWeek {
  number: number
  block?: string
  /** ISO date (YYYY-MM-DD). Only when the coach provided it. */
  startDate?: string
  endDate?: string
  coachNotes?: string
  /** The untouched Messenger message, for reference. */
  originalMessage?: string
  workouts: Workout[]
}

export type WorkoutSectionKey = 'warmup' | 'main' | 'finisher' | 'cooldown'

/** A unit that athletes can tick off: a standalone exercise, a superset item or a whole group. */
export interface Trackable {
  id: string
  name: string
  kind: 'exercise' | 'group'
  setCount: number
  exercise?: Exercise
  group?: ExerciseGroup
}

/** One of the standing A-J warm-up drills done before every workout. */
export interface WarmupDrill {
  id: string
  name?: string
  videoUrl?: string
  instructions?: string
}
