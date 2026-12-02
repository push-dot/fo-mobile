import type { AppNotification, ListEnvelope } from '@push/api-client'
import { NOTIFICATION_GROUPS } from '../constants'
import type { NotificationListRow } from '../types'
import { groupLabel } from './format'

export const notificationRows = (items: readonly AppNotification[], now: Date): NotificationListRow[] =>
  NOTIFICATION_GROUPS.flatMap((title): NotificationListRow[] => {
    const data = items.filter((n) => groupLabel(n.createdAt, now) === title)
    return data.length ? [{ type: 'header', key: `h:${title}`, title, first: false }, ...data.map((n): NotificationListRow => ({ type: 'item', key: n.id, n }))] : []
  }).map((r, i) => (r.type === 'header' ? { ...r, first: i === 0 } : r))

export const hasUnread = (items: readonly AppNotification[]) => items.some((n) => !n.readAt)

export const countUnread = (raw: ListEnvelope<AppNotification> | undefined) => raw?.data.filter((n) => !n.readAt).length ?? 0
