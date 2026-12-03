import { localized } from '@/shared/i18n'
import type { SkeletonRowsShape } from '@/shared/components'
import { botChatPath, offerDetailPath, postingPath, postPath, ROUTES } from '@/shared/navigation/routes'
import type { NotificationHref, NotificationTarget } from './types'

export const NOTIFICATION_PAGE_LIMIT = 50
export const NOTIFICATIONS_TITLE = localized({ ko: '알림', en: 'Notifications' })
export const NOTIFICATION_EMPTY = localized({ ko: '아직 받은 알림이 없어요.', en: 'No notifications yet.' })
export const NOTIFICATION_ERROR = localized({ ko: '알림을 불러오지 못했어요. 잠시 후 다시 열어 주세요.', en: 'Couldn’t load notifications. Please reopen in a moment.' })
export const NOTIFICATION_SETTINGS_LABEL = localized({ ko: '알림 설정', en: 'Notification settings' })
export const READ_ALL_LABEL = localized({ ko: '모두 읽음', en: 'Mark all read' })
export const UNREAD_PREFIX = localized({ ko: '안 읽음, ', en: 'Unread, ' })
export const DEADLINE_TITLE = localized({ ko: '마감 임박 공고', en: 'Closing soon' })
export const NOTIFICATION_GROUPS = [localized({ ko: '오늘', en: 'Today' }), localized({ ko: '이번 주', en: 'This week' }), localized({ ko: '이전', en: 'Earlier' })] as const


export const NOTIFICATION_SKELETON: SkeletonRowsShape = {
  count: 6,
  lead: { size: 44, radius: 15 },
  lines: [
    { width: '35%', height: 12 },
    { width: '90%', height: 16 },
  ],
}

export const TIME_LABEL_COPY = { now: localized({ ko: '방금', en: 'Just now' }), minutes: localized({ ko: '분 전', en: 'm ago' }), hours: localized({ ko: '시간 전', en: 'h ago' }), am: localized({ ko: '오전', en: 'AM' }), pm: localized({ ko: '오후', en: 'PM' }), yesterday: localized({ ko: '어제', en: 'Yesterday' }), month: localized({ ko: '월', en: '/' }), day: localized({ ko: '일', en: '' }), count: localized({ ko: '개', en: '' }) } as const

export const DAY_MS = 86_400_000
export const WEEK_DAYS = 7
export const HALF_DAY_HOURS = 12
export const MINUTE_MS = 60_000
export const MINUTES_PER_HOUR = 60
export const RELATIVE_HOURS_UNTIL_MIN = 180
export const IOS_NOT_DETERMINED = 0
export const IOS_DENIED = 1
export const NOTIFICATION_ROW_ESTIMATE = 72

export const NOTIFICATION_TARGET_HREF: Partial<Record<NotificationTarget['kind'], (id: string) => NotificationHref>> = {
  posting: postingPath,
  offer: offerDetailPath,
  post: postPath,
  conversation: () => ROUTES.botHome,
  bot: botChatPath,
  calendar: () => ({ pathname: ROUTES.myTab, params: { tab: 'activity', sub: 'calendar' } }),
  activity: () => ({ pathname: ROUTES.myTab, params: { tab: 'activity', sub: 'applications' } }),
}

export const NOTIFICATION_GROUP_HEADER_LAYOUT = { headerPaddingTop: 22 }

export const NOTIFICATION_ROW_LAYOUT = { rowGap: 14, rowPaddingVertical: 14, dotWidth: 8, dotHeight: 8 }

export const NOTIFICATIONS_EMPTY_LAYOUT = { skeletonWidth: 40, skeletonHeight: 12, errorMarginTop: 40 }

export const CLOCK_MINUTE_WIDTH = 2
