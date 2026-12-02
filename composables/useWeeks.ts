import { weeks } from '~/data/workouts'

const ACTIVE_WEEK_KEY = 'training-hub:active-week'

let listening = false

export function useWeeks() {
  const chosenWeek = useState<number | null>('active-week', () => null)

  const currentWeek = computed(() => resolveActiveWeek(weeks, chosenWeek.value))

  function getWeek(number: number) {
    return weeks.find((week) => week.number === number)
  }

  function readActiveWeek() {
    if (import.meta.server) return
    try {
      const raw = localStorage.getItem(ACTIVE_WEEK_KEY)
      const number = Number(raw)
      chosenWeek.value =
        raw && Number.isInteger(number) && weeks.some((week) => week.number === number) ? number : null
    } catch {
      chosenWeek.value = null
    }

    if (!listening) {
      listening = true
      window.addEventListener('storage', (event) => {
        if (event.key === ACTIVE_WEEK_KEY) readActiveWeek()
      })
    }
  }

  function setActiveWeek(number: number) {
    if (!weeks.some((week) => week.number === number)) return
    chosenWeek.value = number
    try {
      localStorage.setItem(ACTIVE_WEEK_KEY, String(number))
    } catch {
      // The choice still applies for this visit when storage is blocked.
    }
  }

  return { weeks, currentWeek, getWeek, readActiveWeek, setActiveWeek }
}
