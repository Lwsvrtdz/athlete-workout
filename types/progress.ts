export interface SetProgress {
  completed: boolean
  reps: number | null
  weight: number | null
}

export interface ExerciseProgress {
  /** Used for trackables without sets. Set-based trackables derive completion from their sets. */
  completed: boolean
  sets: SetProgress[]
  actualDistance?: string
  actualDuration?: string
  /** Free-text result such as "5 rounds + 3 reps" or "14:32". */
  result?: string
}

export interface WorkoutProgress {
  completed: boolean
  completedAt?: string
  updatedAt: string
  rpe?: number | null
  actualDuration?: string
  actualDistance?: string
  notes?: string
  exercises: Record<string, ExerciseProgress>
}

export interface ProgressState {
  version: 1
  /** weeks[weekNumber][workoutId] */
  weeks: Record<string, Record<string, WorkoutProgress>>
}

export interface ProgressBackup {
  app: 'training-hub'
  formatVersion: 1
  exportedAt: string
  progress: ProgressState
}

export type WorkoutStatus = 'not-started' | 'in-progress' | 'completed'
