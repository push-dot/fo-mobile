import type { AppNotification } from '@push/api-client'
import { NOTIFICATION_TARGET_HREF } from '../constants'
import type { NotificationHref, NotificationTarget, PushDataFields } from '../types'

export const notificationHref = ({ target }: Pick<AppNotification, 'target'>): NotificationHref | null => NOTIFICATION_TARGET_HREF[target.kind]?.(target.id) ?? null

const isPushTarget = (data: unknown): data is NotificationTarget => {
  if (!data || typeof data !== 'object') return false
  const row = data as PushDataFields
  return typeof row.kind === 'string' && typeof row.id === 'string'
}

export const notificationHrefFromPush = (data: unknown): NotificationHref | null =>
  isPushTarget(data) ? notificationHref({ target: data }) : null
