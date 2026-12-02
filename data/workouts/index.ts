import type { TrainingWeek } from '../../types/workout'
import { sortedWeeks, validateWeek } from '../../utils/workout'

// Every `week-<number>.ts` file in this folder is registered automatically.
const modules = import.meta.glob<{ default: TrainingWeek }>('./week-*.ts', { eager: true })

function loadWeeks(): TrainingWeek[] {
  const problems: string[] = []
  const seen = new Set<number>()
  const weeks: TrainingWeek[] = []

  for (const [path, module] of Object.entries(modules)) {
    const week = module.default
    const fileNumber = Number(/week-(\d+(?:\.\d)?)\.ts$/.exec(path)?.[1])

    if (fileNumber !== week.number) {
      problems.push(`${path}: file name says week ${fileNumber} but "number" is ${week.number}`)
    }
    if (seen.has(week.number)) problems.push(`${path}: duplicate week ${week.number}`)
    seen.add(week.number)
    problems.push(...validateWeek(week))
    weeks.push(week)
  }

  if (problems.length > 0) {
    throw new Error(`Invalid workout data:\n- ${problems.join('\n- ')}`)
  }
  return sortedWeeks(weeks)
}

export const weeks: TrainingWeek[] = loadWeeks()
