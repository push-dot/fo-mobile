import type { SkeletonRowsShape } from '@/shared/components'
import { botChatPath, offerDetailPath, postingPath, postPath, ROUTES } from '@/shared/navigation/routes'
import type { NotificationHref, NotificationTarget } from './types'

export const NOTIFICATION_PAGE_LIMIT = 50
export const NOTIFICATIONS_TITLE = '알림'
export const NOTIFICATION_EMPTY = '아직 받은 알림이 없어요.'
export const NOTIFICATION_ERROR = '알림을 불러오지 못했어요. 잠시 후 다시 열어 주세요.'
export const NOTIFICATION_SETTINGS_LABEL = '알림 설정'
export const READ_ALL_LABEL = '모두 읽음'
export const UNREAD_PREFIX = '안 읽음, '
export const DEADLINE_TITLE = '마감 임박 공고'
export const NOTIFICATION_GROUPS = ['오늘', '이번 주', '이전'] as const


export const NOTIFICATION_SKELETON: SkeletonRowsShape = {
  count: 6,
  lead: { size: 44, radius: 15 },
  lines: [
    { width: '35%', height: 12 },
    { width: '90%', height: 16 },
  ],
}

export const TIME_LABEL_COPY = { now: '방금', minutes: '분 전', hours: '시간 전', am: '오전', pm: '오후', yesterday: '어제', month: '월', day: '일', count: '개' } as const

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
