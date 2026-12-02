import { calendarDate, DAY, timeAgo } from '@/shared/utils'
import { RECENT_POST_DAYS } from '../constants'

export const postedAt = (iso: string, now: Date) => {
  if (now.getTime() - new Date(iso).getTime() < RECENT_POST_DAYS * DAY) return timeAgo(iso, now)
  return calendarDate(new Date(iso), now)
}
