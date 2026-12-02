import { weeks } from '~/data/workouts'

const ACTIVE_WEEK_KEY = 'training-hub:active-week'

let listening = false

export function useWeeks() {
  // Stays null during SSR/prerender and is set after mount, so the "current week"
  // can follow the visitor's date without causing a hydration mismatch.
  const today = useState<string | null>('today', () => null)
  const chosenWeek = useState<number | null>('active-week', () => null)

  const currentWeek = computed(() => resolveActiveWeek(weeks, chosenWeek.value, today.value))

  function getWeek(number: number) {
    return weeks.find((week) => week.number === number)
  }

  function setToday() {
    const now = new Date()
    const pad = (value: number) => String(value).padStart(2, '0')
    today.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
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

  return { weeks, currentWeek, getWeek, setToday, readActiveWeek, setActiveWeek }
}
