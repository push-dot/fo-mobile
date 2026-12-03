import { formatClock, formatMonthDay } from '@/shared/utils'
import {
  DAY_MS as DAY,
  DEADLINE_TITLE,
  MINUTE_MS,
  MINUTES_PER_HOUR,
  NOTIFICATION_GROUPS,
  NOTIFICATIONS_TITLE,
  RELATIVE_HOURS_UNTIL_MIN,
  TIME_LABEL_COPY as T,
  WEEK_DAYS,
} from '../constants'
import type { NotificationA11yFields, NotificationGroup, NotificationTitleFields } from '../types'

export const notificationTitle = (n: NotificationTitleFields) => (n.type === 'DEADLINE' ? DEADLINE_TITLE : n.title)

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

const daysAgo = (t: Date, now: Date) => Math.round((startOfDay(now) - startOfDay(t)) / DAY)

export const timeLabel = (iso: string, now: Date) => {
  const t = new Date(iso)
  const min = Math.floor((now.getTime() - t.getTime()) / MINUTE_MS)
  const days = daysAgo(t, now)
  if (days === 0) {
    if (min < 1) return T.now
    if (min < MINUTES_PER_HOUR) return `${min}${T.minutes}`
    if (min < RELATIVE_HOURS_UNTIL_MIN) return `${Math.floor(min / MINUTES_PER_HOUR)}${T.hours}`
    return formatClock(t.getHours(), t.getMinutes())
  }
  if (days === 1) return T.yesterday
  return formatMonthDay(t)
}

export const groupLabel = (iso: string, now: Date): NotificationGroup => {
  const days = daysAgo(new Date(iso), now)
  const [today, week, earlier] = NOTIFICATION_GROUPS
  return days === 0 ? today : days < WEEK_DAYS ? week : earlier
}

export const notificationA11y = (n: NotificationA11yFields, unreadPrefix: string, now: Date) =>
  `${n.readAt ? '' : unreadPrefix}${notificationTitle(n)}, ${n.body}, ${timeLabel(n.createdAt, now)}`

export const notificationsBellLabel = (unread: number) => (unread ? `${NOTIFICATIONS_TITLE} ${unread}${T.count}` : NOTIFICATIONS_TITLE)
