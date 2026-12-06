import type { Href } from 'expo-router'
import type { AppNotification, CurrentNotice } from '@push/api-client'
import type { NOTIFICATION_GROUPS } from './constants'

export type PushPermission = 'granted' | 'denied' | 'undetermined'
export type PushPlatform = 'ios' | 'android'

export type PushDevicePorts = {
  permission: () => Promise<PushPermission>
  request: () => Promise<PushPermission>
  token: () => Promise<string | null>
  platform: () => PushPlatform | null
  register: (token: string, platform: PushPlatform) => Promise<unknown>
  remove: (token: string) => Promise<unknown>
}

export type NotificationPermissionSnapshot = {
  status: string
  iosStatus?: number
}

export type NotificationGroup = (typeof NOTIFICATION_GROUPS)[number]

export type NotificationListRow =
  | { type: 'header'; key: string; title: NotificationGroup; first: boolean }
  | { type: 'item'; key: string; n: AppNotification }

export type NotificationTarget = AppNotification['target']

export type NotificationHref = Href

export type NotificationGroupHeaderProps = { title: string; first: boolean }

export type NotificationRowProps = { n: AppNotification; onPress: (item: AppNotification) => void }

export type NotificationsEmptyProps = { pending: boolean; error: boolean }

export type PushDeviceRegistration = { token: string; platform: PushPlatform }

export type TokenClaim = { gen: number; token: string }

export type PushOpenState = { handledId: string | null }

export type NoticeDismissState = { dismissed: string | null }

export type NoticeBannerProps = { notice: CurrentNotice; onOpen: () => void; onClose: () => void }

export type NotificationTitleFields = { type: string; title: string }

export type NotificationA11yFields = NotificationTitleFields & { body: string; createdAt: string; readAt: string | null }

export type PushDataFields = { kind?: unknown; id?: unknown }

export type NotificationSettingsLike = { status: string; ios?: { status: number } }
