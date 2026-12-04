import { DATE_FORMAT as F, DAY, FIRST_YEAR, HOUR, MIN, TIME_AGO, WEEKDAYS } from './constants'

export const formatMonthDay = (d: Date) => F.monthDay(d.getMonth() + 1, d.getDate())

export const formatYearMonth = (year: number, month: number) => F.yearMonth(year, month)

export const formatFullDate = (d: Date) => F.fullDate(d.getFullYear(), d.getMonth() + 1, d.getDate())

export const formatNumericDate = (d: Date) => F.numericDate(d.getFullYear(), d.getMonth() + 1, d.getDate())

export const formatClock = (hour: number, minute: number) => F.clock(hour >= 12, hour % 12 || 12, String(minute).padStart(2, '0'))

export const formatHour = (hour: number) => F.hour(hour >= 12, hour % 12 || 12)

export const formatMonth = (d: Date) => formatYearMonth(d.getFullYear(), d.getMonth() + 1)

export const formatDay = (d: Date) => `${formatMonthDay(d)} (${WEEKDAYS[d.getDay()]})`

export const formatTime = (d: Date) => formatClock(d.getHours(), d.getMinutes())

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
    ? formatMonthDay(d)
    : formatNumericDate(d)

export const timeAgo = (iso: string, now: Date) => {
  const d = new Date(iso)
  const diff = Math.max(0, now.getTime() - d.getTime())
  if (diff < MIN) return TIME_AGO.now
  if (diff < HOUR) return TIME_AGO.minutes(Math.floor(diff / MIN))
  if (diff < DAY) return TIME_AGO.hours(Math.floor(diff / HOUR))
  if (diff < 2 * DAY) return TIME_AGO.yesterday
  if (diff < 7 * DAY) return TIME_AGO.days(Math.floor(diff / DAY))
  return calendarDate(d, now)
}
