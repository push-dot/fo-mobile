import { DATE_UNIT as U, DAY, FIRST_YEAR, HOUR, MERIDIEM, MIN, TIME_AGO, WEEKDAYS } from './constants'

export const formatMonth = (d: Date) => `${d.getFullYear()}${U.year} ${d.getMonth() + 1}${U.month}`

export const formatDay = (d: Date) => `${d.getMonth() + 1}${U.month} ${d.getDate()}${U.day} (${WEEKDAYS[d.getDay()]})`

export const formatTime = (d: Date) => {
  const h = d.getHours()
  return `${h < 12 ? MERIDIEM.am : MERIDIEM.pm} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`
}

export const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)

export const withTime = (day: Date, time: Date) =>
  new Date(day.getFullYear(), day.getMonth(), day.getDate(), time.getHours(), time.getMinutes())

export const toPickerUtc = (d: Date) => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString()

export const fromPickerUtc = (d: Date) => new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())

export const yearsBetween = (now: Date, min?: Date, max?: Date) => {
  const from = min?.getFullYear() ?? FIRST_YEAR
  const to = (max ?? now).getFullYear()
  return Array.from({ length: to - from + 1 }, (_, i) => to - i)
}

export const clampMonth = (d: Date, min?: Date, max?: Date) => {
  if (min && d < startOfMonth(min)) return startOfMonth(min)
  if (max && d > startOfMonth(max)) return startOfMonth(max)
  return d
}

export const calendarDate = (d: Date, now: Date) =>
  d.getFullYear() === now.getFullYear()
    ? `${d.getMonth() + 1}${U.month} ${d.getDate()}${U.day}`
    : `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`

export const timeAgo = (iso: string, now: Date) => {
  const d = new Date(iso)
  const diff = Math.max(0, now.getTime() - d.getTime())
  if (diff < MIN) return TIME_AGO.now
  if (diff < HOUR) return `${Math.floor(diff / MIN)}${TIME_AGO.minutes}`
  if (diff < DAY) return `${Math.floor(diff / HOUR)}${TIME_AGO.hours}`
  if (diff < 2 * DAY) return TIME_AGO.yesterday
  if (diff < 7 * DAY) return `${Math.floor(diff / DAY)}${TIME_AGO.days}`
  return calendarDate(d, now)
}
