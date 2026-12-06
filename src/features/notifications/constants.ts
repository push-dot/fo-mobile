import { localized, plural } from '@/shared/i18n'
import type { SkeletonRowsShape } from '@/shared/components'
import { botChatPath, offerDetailPath, postingPath, postPath, ROUTES } from '@/shared/navigation/routes'
import type { NotificationHref, NotificationTarget } from './types'

export const NOTIFICATION_PAGE_LIMIT = 50
export const NOTICE_LEGAL_ROUTE = '/settings/legal'
export const NOTICE_DISMISSED_KEY = 'push-notice-dismissed'
export const NOTICE_ACTION_LABEL = localized({ ko: '변경 내용 보기', en: 'See changes' })
export const NOTICE_CLOSE_LABEL = localized({ ko: '공지 닫기', en: 'Close notice' })
export const NOTIFICATION_CHANNEL_NAME = localized({ ko: '알림', en: 'Notifications' })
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

export const TIME_LABEL_COPY = { now: localized({ ko: '방금', en: 'Just now' }), minutes: localized<(n: number) => string>({ ko: (n) => `${n}분 전`, en: (n) => `${n}m ago` }), hours: localized<(n: number) => string>({ ko: (n) => `${n}시간 전`, en: (n) => `${n}h ago` }), yesterday: localized({ ko: '어제', en: 'Yesterday' }), bell: localized<(unread: number) => string>({ ko: (unread) => `알림 ${unread}개`, en: (unread) => `${unread} unread ${plural(unread, 'notification')}` }) } as const

export const DAY_MS = 86_400_000
export const WEEK_DAYS = 7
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
  notice: () => NOTICE_LEGAL_ROUTE,
}

export const NOTIFICATION_GROUP_HEADER_LAYOUT = { headerPaddingTop: 22 }

export const NOTIFICATION_ROW_LAYOUT = { rowGap: 14, rowPaddingVertical: 14, dotWidth: 8, dotHeight: 8 }

export const NOTIFICATIONS_EMPTY_LAYOUT = { skeletonWidth: 40, skeletonHeight: 12, errorMarginTop: 40 }


export const NOTICE_BANNER_LAYOUT = { iconSize: 20, closeIconSize: 18, bannerGap: 10, bannerPaddingVertical: 10, bannerPaddingLeft: 14, bannerPaddingRight: 10, bannerBorderRadius: 18, messageFontSize: 14, messageLineHeight: 20, actionHeight: 36, actionPaddingHorizontal: 14, actionBorderRadius: 18, actionLabelFontSize: 14, closeSize: 28 } as const
