import type {
  ExerciseProgress,
  ProgressState,
  SetProgress,
  WorkoutProgress,
} from '~/types/progress'

const STORAGE_KEY = 'training-hub:progress'
const SAVE_DELAY_MS = 250

let saveTimer: ReturnType<typeof setTimeout> | undefined
let listening = false

const blankToUndefined = (value: string | undefined) => (value?.trim() ? value : undefined)

export function useWorkoutProgress() {
  const state = useState<ProgressState>('progress', emptyProgress)
  const ready = useState('progress-ready', () => false)
  const notice = useState<string | null>('progress-notice', () => null)

  function writeNow() {
    clearTimeout(saveTimer)
    saveTimer = undefined
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
    } catch {
      notice.value = 'Progress could not be saved in this browser. Export a backup to keep it safe.'
    }
  }

  function scheduleSave() {
    clearTimeout(saveTimer)
    saveTimer = setTimeout(writeNow, SAVE_DELAY_MS)
  }

  function read() {
    let raw: string | null = null
    try {
      raw = localStorage.getItem(STORAGE_KEY)
    } catch {
      notice.value = 'This browser blocks local storage, so progress will not be kept.'
      return
    }

    if (!raw) {
      state.value = emptyProgress()
      return
    }

    let loaded: ProgressState | null = null
    try {
      loaded = sanitizeProgress(JSON.parse(raw))
    } catch {
      loaded = null
    }

    if (loaded) {
      state.value = loaded
    } else {
      localStorage.setItem(`${STORAGE_KEY}:corrupt`, raw)
      state.value = emptyProgress()
      notice.value = 'Saved progress was unreadable and has been set aside. Start fresh or import a backup.'
    }
  }

  function init() {
    if (import.meta.server) return
    read()
    ready.value = true

    if (!listening) {
      listening = true
      window.addEventListener('storage', (event) => {
        if (event.key === STORAGE_KEY) read()
      })
      window.addEventListener('pagehide', () => {
        if (saveTimer) writeNow()
      })
    }
  }

  function workoutProgress(week: number, sessionKey: string): WorkoutProgress | undefined {
    return state.value.weeks[String(week)]?.[sessionKey]
  }

  function exerciseProgress(
    week: number,
    sessionKey: string,
    exerciseId: string,
  ): ExerciseProgress | undefined {
    return workoutProgress(week, sessionKey)?.exercises[exerciseId]
  }

  function ensureWorkout(week: number, sessionKey: string): WorkoutProgress {
    const weekEntry = (state.value.weeks[String(week)] ??= {})
    return (weekEntry[sessionKey] ??= {
      completed: false,
      updatedAt: new Date().toISOString(),
      exercises: {},
    })
  }

  function ensureExercise(week: number, sessionKey: string, exerciseId: string): ExerciseProgress {
    const workout = ensureWorkout(week, sessionKey)
    return (workout.exercises[exerciseId] ??= { completed: false, sets: [] })
  }

  function touch(week: number, sessionKey: string) {
    ensureWorkout(week, sessionKey).updatedAt = new Date().toISOString()
    scheduleSave()
  }

  function setWorkoutCompleted(week: number, sessionKey: string, completed: boolean) {
    const workout = ensureWorkout(week, sessionKey)
    workout.completed = completed
    workout.completedAt = completed ? new Date().toISOString() : undefined
    touch(week, sessionKey)
  }

  function updateWorkout(
    week: number,
    sessionKey: string,
    patch: Partial<Pick<WorkoutProgress, 'rpe' | 'notes' | 'actualDuration' | 'actualDistance'>>,
  ) {
    const workout = ensureWorkout(week, sessionKey)
    if ('rpe' in patch) workout.rpe = patch.rpe ?? null
    if ('notes' in patch) workout.notes = blankToUndefined(patch.notes)
    if ('actualDuration' in patch) workout.actualDuration = blankToUndefined(patch.actualDuration)
    if ('actualDistance' in patch) workout.actualDistance = blankToUndefined(patch.actualDistance)
    touch(week, sessionKey)
  }

  function updateExercise(
    week: number,
    sessionKey: string,
    exerciseId: string,
    patch: Partial<Pick<ExerciseProgress, 'completed' | 'actualDistance' | 'actualDuration' | 'result'>>,
  ) {
    const exercise = ensureExercise(week, sessionKey, exerciseId)
    if ('completed' in patch) exercise.completed = patch.completed === true
    if ('actualDistance' in patch) exercise.actualDistance = blankToUndefined(patch.actualDistance)
    if ('actualDuration' in patch) exercise.actualDuration = blankToUndefined(patch.actualDuration)
    if ('result' in patch) exercise.result = blankToUndefined(patch.result)
    touch(week, sessionKey)
  }

  function updateSet(
    week: number,
    sessionKey: string,
    exerciseId: string,
    index: number,
    patch: Partial<SetProgress>,
  ) {
    const exercise = ensureExercise(week, sessionKey, exerciseId)
    while (exercise.sets.length <= index) {
      exercise.sets.push({ completed: false, reps: null, weight: null })
    }
    Object.assign(exercise.sets[index]!, patch)
    touch(week, sessionKey)
  }

  function setAllSets(week: number, sessionKey: string, exerciseId: string, count: number, completed: boolean) {
    const exercise = ensureExercise(week, sessionKey, exerciseId)
    for (let index = 0; index < count; index++) {
      while (exercise.sets.length <= index) {
        exercise.sets.push({ completed: false, reps: null, weight: null })
      }
      exercise.sets[index]!.completed = completed
    }
    touch(week, sessionKey)
  }

  function replaceAll(next: ProgressState) {
    state.value = next
    writeNow()
  }

  function mergeIn(incoming: ProgressState) {
    replaceAll(mergeProgress(state.value, incoming))
  }

  function reset() {
    replaceAll(emptyProgress())
  }

  function exportBackup() {
    return createBackup(sanitizeProgress(state.value) ?? emptyProgress())
  }

  return {
    state,
    ready,
    notice,
    init,
    workoutProgress,
    exerciseProgress,
    setWorkoutCompleted,
    updateWorkout,
    updateExercise,
    updateSet,
    setAllSets,
    replaceAll,
    mergeIn,
    reset,
    exportBackup,
  }
}
