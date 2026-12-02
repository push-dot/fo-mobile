import { ROW_TIME_DAY_MS as DAY, ROW_TIME_HOUR_MS as HOUR, ROW_TIME_MINUTE_MS as MIN, BOT_TEXT as T } from '../constants'

export const rowTime = (at: Date, now: Date): string => {
  const diff = Math.max(0, now.getTime() - at.getTime())
  if (diff < MIN) return T.now
  if (diff < HOUR) return `${Math.floor(diff / MIN)}${T.minutesAgo}`
  if (diff < DAY) return `${Math.floor(diff / HOUR)}${T.hoursAgo}`
  if (diff < 2 * DAY) return T.yesterday
  const day = `${at.getMonth() + 1}${T.month}${at.getDate()}${T.day}`
  return at.getFullYear() === now.getFullYear() ? day : `${at.getFullYear()}. ${at.getMonth() + 1}. ${at.getDate()}.`
}
