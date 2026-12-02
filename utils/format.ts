import type { Exercise, GroupFormat, SetPrescription, WorkoutCategory } from '../types/workout'

export const CATEGORY_LABELS: Record<WorkoutCategory, string> = {
  strength: 'Strength',
  running: 'Running',
  conditioning: 'Conditioning',
  mobility: 'Mobility',
  hybrid: 'Hybrid',
  other: 'Other',
}

export const FORMAT_LABELS: Record<GroupFormat, string> = {
  superset: 'Superset',
  circuit: 'Circuit',
  amrap: 'AMRAP',
  emom: 'EMOM',
  'for-time': 'For time',
  other: 'Group',
}

export interface PrescriptionPart {
  label?: string
  value: string
}

function repsText(reps: string | number): string {
  return typeof reps === 'number' || /^\d+$/.test(reps) ? `${reps} reps` : String(reps)
}

export function primaryParts(
  source: Pick<Exercise, 'sets' | 'reps' | 'weight' | 'distance' | 'duration'>,
  setsOverride?: number,
): PrescriptionPart[] {
  const parts: PrescriptionPart[] = []
  const sets = source.sets ?? setsOverride

  if (sets !== undefined && source.reps !== undefined) {
    parts.push({ value: `${sets} × ${source.reps}` })
  } else if (sets !== undefined) {
    parts.push({ value: `${sets} ${sets === 1 ? 'set' : 'sets'}` })
  } else if (source.reps !== undefined) {
    parts.push({ value: repsText(source.reps) })
  }

  if (source.weight) parts.push({ value: `@ ${source.weight}` })
  if (source.distance) parts.push({ value: source.distance })
  if (source.duration) parts.push({ value: source.duration })

  return parts
}

export function metaParts(
  source: Pick<Exercise, 'rest' | 'tempo' | 'rpe'>,
  rest?: string,
): PrescriptionPart[] {
  const parts: PrescriptionPart[] = []
  const restValue = source.rest ?? rest
  if (restValue) parts.push({ label: 'Rest', value: restValue })
  if (source.tempo) parts.push({ label: 'Tempo', value: source.tempo })
  if (source.rpe) parts.push({ label: 'RPE', value: source.rpe })
  return parts
}

export function describeSet(set: SetPrescription): string {
  const pieces: string[] = []
  if (set.reps !== undefined) pieces.push(String(set.reps))
  if (set.weight) pieces.push(`@ ${set.weight}`)
  if (set.distance) pieces.push(set.distance)
  if (set.duration) pieces.push(set.duration)
  if (set.tempo) pieces.push(`tempo ${set.tempo}`)
  if (set.rpe) pieces.push(`RPE ${set.rpe}`)
  if (set.rest) pieces.push(`rest ${set.rest}`)
  if (set.note) pieces.push(set.note)
  return pieces.join(' · ')
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})
const dateFormatWithYear = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatDate(iso: string, withYear = false): string {
  const date = new Date(`${iso}T00:00:00Z`)
  return (withYear ? dateFormatWithYear : dateFormat).format(date)
}

export function formatDateRange(start?: string, end?: string): string | null {
  if (start && end) return `${formatDate(start)} – ${formatDate(end, true)}`
  if (start) return `From ${formatDate(start, true)}`
  if (end) return `Until ${formatDate(end, true)}`
  return null
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function parseExactNumber(value: string | number | undefined): number | null {
  if (value === undefined) return null
  if (typeof value === 'number') return value
  const match = /^(\d+(?:\.\d+)?)\s*(?:kg|kgs|lb|lbs)?$/i.exec(value.trim())
  return match ? Number(match[1]) : null
}

export function weightUnit(value: string | undefined): string | null {
  const match = value ? /(kg|kgs|lb|lbs)\b/i.exec(value) : null
  return match ? match[1]!.toLowerCase() : null
}
