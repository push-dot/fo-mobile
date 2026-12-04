import { formatMonthDay } from '@/shared/utils'
import { AGO_COPY, MINUTE_MS, MINUTES_PER } from '../constants'

export const ago = (iso: string, now: number) => {
  const d = new Date(iso)
  const min = Math.floor((now - d.getTime()) / MINUTE_MS)
  if (min < 1) return AGO_COPY.now
  if (min < MINUTES_PER.hour) return AGO_COPY.minutes(min)
  if (min < MINUTES_PER.day) return AGO_COPY.hours(Math.floor(min / MINUTES_PER.hour))
  if (min < MINUTES_PER.day * 2) return AGO_COPY.yesterday
  return formatMonthDay(d)
}
