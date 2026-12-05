import { formatMonthDay, formatNumericDate } from '@/shared/utils'
import { ROW_TIME_DAY_MS as DAY, ROW_TIME_HOUR_MS as HOUR, ROW_TIME_MINUTE_MS as MIN, BOT_TEXT as T } from '../constants'

export const rowTime = (at: Date, now: Date): string => {
  const diff = Math.max(0, now.getTime() - at.getTime())
  if (diff < MIN) return T.now
  if (diff < HOUR) return T.minutesAgo(Math.floor(diff / MIN))
  if (diff < DAY) return T.hoursAgo(Math.floor(diff / HOUR))
  if (diff < 2 * DAY) return T.yesterday
  return at.getFullYear() === now.getFullYear() ? formatMonthDay(at) : formatNumericDate(at)
}
