import { DATE_PART_WIDTH } from '../constants'

export const toDayParam = (d: Date) => {
  const month = String(d.getMonth() + 1).padStart(DATE_PART_WIDTH, '0')
  const day = String(d.getDate()).padStart(DATE_PART_WIDTH, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

export const fromDayParam = (s: string): Date | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
  return date
}

export const atHour = (day: Date, hour: number) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, 0)
