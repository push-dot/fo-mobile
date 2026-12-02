import { IOS_DENIED, IOS_NOT_DETERMINED } from '../constants'
import type { NotificationPermissionSnapshot, NotificationSettingsLike, PushPermission } from '../types'

export const notificationPermissionOff = (snapshot: NotificationPermissionSnapshot) => {
  if (snapshot.iosStatus !== undefined) {
    return snapshot.iosStatus === IOS_NOT_DETERMINED || snapshot.iosStatus === IOS_DENIED
  }
  return snapshot.status !== 'granted'
}

export const pushPermissionOf = (snapshot: NotificationPermissionSnapshot): PushPermission => {
  if (!notificationPermissionOff(snapshot)) return 'granted'
  if (snapshot.iosStatus === IOS_DENIED || snapshot.status === 'denied') return 'denied'
  return 'undetermined'
}

export const showNotificationSettings = (snapshot: NotificationPermissionSnapshot | null) =>
  snapshot !== null && notificationPermissionOff(snapshot)

export const permissionSnapshotOf = (settings: NotificationSettingsLike): NotificationPermissionSnapshot => ({
  status: settings.status,
  iosStatus: settings.ios?.status,
})
