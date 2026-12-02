import { weeks } from '~/data/workouts'

export function useWeeks() {
  // Stays null during SSR/prerender and is set after mount, so the "current week"
  // can follow the visitor's date without causing a hydration mismatch.
  const today = useState<string | null>('today', () => null)

  const currentWeek = computed(() => findCurrentWeek(weeks, today.value))

  function getWeek(number: number) {
    return weeks.find((week) => week.number === number)
  }

  function setToday() {
    const now = new Date()
    const pad = (value: number) => String(value).padStart(2, '0')
    today.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  }

  return { weeks, currentWeek, getWeek, setToday }
}
