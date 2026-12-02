import { AGO_COPY, MINUTE_MS, MINUTES_PER } from '../constants'

export const ago = (iso: string, now: number) => {
  const d = new Date(iso)
  const min = Math.floor((now - d.getTime()) / MINUTE_MS)
  if (min < 1) return AGO_COPY.now
  if (min < MINUTES_PER.hour) return `${min}${AGO_COPY.minutes}`
  if (min < MINUTES_PER.day) return `${Math.floor(min / MINUTES_PER.hour)}${AGO_COPY.hours}`
  if (min < MINUTES_PER.day * 2) return AGO_COPY.yesterday
  return `${d.getMonth() + 1}${AGO_COPY.month} ${d.getDate()}${AGO_COPY.day}`
}
