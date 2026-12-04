import { localized, plural } from '@/shared/i18n'
import type { Href } from 'expo-router'
import type { MenuAction } from '@/shared/components'
import { materialsPath, postingPath } from '@/shared/navigation/routes'
import { spacing } from '@/theme/tokens'
import type { BotAddress, BotColor, BotErrorKind, BotId, LabeledOption, MascotState, ProfileRow, ProfileRowTarget, ScheduleCadence } from './types'

export const BOT_COLORS = ['teal', 'sky', 'blue', 'violet', 'pink', 'red', 'coral', 'amber', 'green', 'brown', 'gray'] as const satisfies readonly BotColor[]

export const BOT_POSTING_SEARCH_LIMIT = 20

export const LIVE_POLL_MS = 3000
export const SEARCH_DEBOUNCE_MS = 300
export const LINK_FINDING_AFTER_MS = 1200

export const FAILED_LINE = localized({ ko: '작업을 끝내지 못했어요. 다시 시도해 주세요.', en: 'Couldn’t finish the task. Please try again.' })

export const MASCOT_LABEL = {
  help: localized({ ko: '확인 필요', en: 'Needs review' }),
  done: localized({ ko: '완료 안 읽음', en: 'Done, unread' }),
  work: localized({ ko: '작업 중', en: 'Working' }),
  think: localized({ ko: '생각 중', en: 'Thinking' }),
  idle: localized({ ko: '대기', en: 'Idle' }),
} as const

export const MASCOT_SPOKEN = {
  help: localized({ ko: '확인 필요', en: 'Needs review' }),
  done: localized({ ko: '완료, 안 읽음', en: 'Done, unread' }),
  work: localized({ ko: '작업 중', en: 'Working' }),
  think: localized({ ko: '생각 중', en: 'Thinking' }),
  idle: localized({ ko: '대기', en: 'Idle' }),
} as const

export const HOME_MENU = [
  { key: 'profile', label: localized({ ko: 'Bot 프로필 보기', en: 'View Bot profile' }), destructive: false },
  { key: 'find', label: localized({ ko: '채팅에서 찾기', en: 'Find in chat' }), destructive: false },
  { key: 'read', label: localized({ ko: '읽음으로 표시', en: 'Mark as read' }), destructive: false },
  { key: 'mute', label: localized({ ko: '알림 끄기', en: 'Mute notifications' }), destructive: false },
  { key: 'delete', label: localized({ ko: '삭제', en: 'Delete' }), destructive: true },
] as const

export const PUSH_MENU_KEYS = ['find', 'read'] as const
export const UNMUTE_LABEL = localized({ ko: '알림 켜기', en: 'Unmute notifications' })
export const ROW_STAGGER_MS = 160

export const HOME_MENU_SYMBOL: Record<(typeof HOME_MENU)[number]['key'], MenuAction['systemImage']> = {
  profile: 'person',
  find: 'magnifyingglass',
  read: 'checkmark.circle',
  mute: 'bell.slash',
  delete: 'trash',
}

export const HOME_MENU_ICON: Record<(typeof HOME_MENU)[number]['key'], MenuAction['icon']> = {
  profile: 'user',
  find: 'search',
  read: 'check',
  mute: 'bell-off',
  delete: 'delete',
}

export const UNMUTE_SYMBOL: MenuAction['systemImage'] = 'bell'
export const UNMUTE_ICON: MenuAction['icon'] = 'bell'

export const RETRY_LABEL = localized({ ko: '다시 시도', en: 'Try again' })
export const CLOSE_LABEL = localized({ ko: '닫기', en: 'Close' })
export const CANCEL_LABEL = localized({ ko: '취소', en: 'Cancel' })
export const BACK_LABEL = localized({ ko: '뒤로', en: 'Back' })
export const CLEAR_LABEL = localized({ ko: '지우기', en: 'Clear' })
export const DELETE_LABEL = localized({ ko: '삭제', en: 'Delete' })
export const LOAD_ERROR_BODY = localized({ ko: '인터넷 연결을 확인하고 다시 시도해 주세요.', en: 'Check your internet connection and try again.' })
export const SEARCH_EMPTY = localized({ ko: '검색 결과가 없어요', en: 'No results' })
export const SEARCH_CLOSE = localized({ ko: '검색 닫기', en: 'Close search' })
export const MATERIALS_LABEL = localized({ ko: '자료', en: 'Materials' })

export const SHEET_TITLE = localized({ ko: 'Bot 만들기', en: 'Create Bot' })
export const NAME_PLACEHOLDER = localized({ ko: '이름', en: 'Name' })
export const SEARCH_PLACEHOLDER = localized({ ko: '회사, 공고, 링크로 찾아보세요', en: 'Search by company, posting, or link' })
export const LINK_BAD = localized({ ko: '공고를 찾지 못한 링크예요.\n채용 공고 링크를 붙여 넣어 주세요.', en: 'We couldn’t find a posting at this link.\nPaste a job posting link.' })
export const LINK_CHECKING_LABEL = localized({ ko: '링크를 확인하는 중', en: 'Checking link' })
export const CREATE_LABEL = localized({ ko: '만들기', en: 'Create' })
export const CREATING_LABEL = localized({ ko: '만드는 중', en: 'Creating' })
export const CREATE_ERROR_TITLE = localized({ ko: 'Bot을 만들지 못했어요', en: 'Couldn’t create the Bot' })
export const CREATE_ERROR_BODY = localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' })
export const CURRENT_PLAN = localized({ ko: '지금 플랜', en: 'Current plan' })
export const UPGRADE_LABEL = localized({ ko: '플랜 업그레이드', en: 'Upgrade plan' })
export const ORGANIZE_LABEL = localized({ ko: 'Bot 삭제하기', en: 'Delete a Bot' })
export const DELETE_HINT = localized({ ko: '하나를 삭제하면 새로 만들 수 있어요.', en: 'Delete one to create a new one.' })
export const LIMIT_MASCOTS = ['teal', 'amber', 'pink'] as const

export const HOME_LOADING_LABEL = localized({ ko: 'Bot 목록을 불러오는 중이에요', en: 'Loading Bots' })
export const HOME_ERROR_TITLE = localized({ ko: 'Bot 목록을 불러오지 못했어요', en: 'Couldn’t load Bots' })
export const NEW_BOT_LABEL = localized({ ko: '새 회사 Bot 만들기', en: 'Create a new company Bot' })
export const SEARCH_LABEL = localized({ ko: '검색', en: 'Search' })
export const SEARCH_HINT = localized({ ko: 'Bot 이름이나 대화 내용으로 찾아보세요', en: 'Search by Bot name or chat' })
export const HERO_NAME = 'Push Bot'
export const PREVIEW_EMPTY = localized({ ko: '아직 나눈 대화가 없어요', en: 'No chats yet' })
export const FIRST_SCREEN = 8
export const LIST_BOTTOM = 150
export const TAB_CLEARANCE = 84
export const BAR_EDGE = 8
export const SEARCH_MESSAGE_GAP = 16
export const HOME_ROW_ESTIMATE = 84
export const SEARCH_ROW_ESTIMATE = 80
export const HOME_SCROLL_THROTTLE = 64
export const HOME_VIEWABILITY = { itemVisiblePercentThreshold: 60 }
export const HOME_LOADING_ROWS: readonly (readonly [number, number?])[] = [[96, 210], [120, 180], [80, 230], [110, 160], [90, 200], [130]]

export const HOME_CHROME = {
  regular: {
    noScale: undefined,
    header: 60,
    searchTop: 68,
    avatar: 44,
    hero: 96,
    rowMascot: 52,
    nameSize: 16,
    nameLine: 22,
    nameLines: 1,
    timeSize: 12,
    timeLine: 16,
    msgSize: 14,
    msgLine: 20,
    msgLines: 2,
    heroNameSize: 17,
    heroNameLine: 24,
    control: 44,
    barGap: 10,
    rowAlign: 'center',
    mascotTop: 0,
    rowGap: 14,
    nameGap: 7,
    rowPadH: 20,
    rowPadV: 10,
    sectSize: 13,
    sectLine: 18,
  },
  xl: {
    noScale: false,
    header: 68,
    searchTop: 68,
    avatar: 52,
    hero: 72,
    rowMascot: 52,
    nameSize: 22,
    nameLine: 29,
    nameLines: 2,
    timeSize: 16,
    timeLine: 29,
    msgSize: 19,
    msgLine: 27,
    msgLines: 3,
    heroNameSize: 24,
    heroNameLine: 32,
    control: 52,
    barGap: 8,
    rowAlign: 'flex-start',
    mascotTop: 2,
    rowGap: spacing[3],
    nameGap: spacing[2],
    rowPadH: 16,
    rowPadV: 12,
    sectSize: 17,
    sectLine: 24,
  },
} as const

export const PROFILE_LOADING_LABEL = localized({ ko: 'Bot 프로필을 불러오는 중이에요', en: 'Loading Bot profile' })
export const PROFILE_ERROR_TITLE = localized({ ko: 'Bot 정보를 불러오지 못했어요', en: 'Couldn’t load Bot info' })
export const COLOR_TITLE = localized({ ko: 'Bot 색', en: 'Bot color' })
export const COLOR_ROW = localized({ ko: '색', en: 'Color' })
export const COLOR_A11Y = localized({ ko: 'Bot 색 바꾸기', en: 'Change Bot color' })
export const DONE_LABEL = localized({ ko: '적용', en: 'Apply' })
export const DELETE_ROW = localized({ ko: 'Bot 삭제', en: 'Delete Bot' })
export const DELETE_BODY = localized({ ko: '기록이 지워지고 되돌릴 수 없어요.', en: 'Its history will be erased. This can’t be undone.' })
export const COMPANIES_ROW = localized({ ko: '회사', en: 'Companies' })
export const NOTIFY_LABEL = localized({ ko: '알림', en: 'Notifications' })
export const POSTING_LABEL = localized({ ko: '공고', en: 'Posting' })
export const FIT_LABEL = localized({ ko: '적합도', en: 'Fit' })
export const ALLOWED_ROW = localized({ ko: '허용한 사이트', en: 'Allowed sites' })
export const ALLOWED_BODY = localized({ ko: 'Bot이 묻지 않고 읽는 사이트예요.', en: 'Sites the Bot reads without asking.' })
export const REVOKE_LABEL = localized({ ko: '허용 해제', en: 'Remove' })
export const ALWAYS_LABEL = localized({ ko: '상시 채용', en: 'Always open' })
export const SITE_KIND = { posting: localized({ ko: '채용 공고', en: 'Job posting' }), company: localized({ ko: '회사 소개', en: 'About the company' }) } as const
export const PROFILE_LOADING_GROUPS: readonly (readonly number[])[] = [[60, 80], [60], [40, 60], [80]]
export const PROFILE_HEAD = {
  regular: { mascot: 104, name: 22, nameLine: 30, sub: 13, subLine: 18 },
  xl: { mascot: 80, name: 28, nameLine: 36, sub: 17, subLine: 24 },
} as const

export const SCHEDULES_ROW = localized({ ko: '예약한 일', en: 'Scheduled tasks' })
export const SCHEDULES_EMPTY_TITLE = localized({ ko: '아직 예약한 일이 없어요', en: 'No scheduled tasks yet' })
export const SCHEDULES_EMPTY_BODY = localized({ ko: '정한 시간마다 Bot이 알아서 일하고 끝나면 알려 드려요.', en: 'The Bot works on your schedule and lets you know when it’s done.' })
export const SCHEDULES_ERROR = localized({ ko: '예약한 일을 불러오지 못했어요.', en: 'Couldn’t load scheduled tasks.' })
export const SCHEDULE_ADD = localized({ ko: '새로 예약하기', en: 'New schedule' })
export const SCHEDULE_SAVE = localized({ ko: '예약하기', en: 'Schedule' })
export const SCHEDULE_PROMPT_LABEL = localized({ ko: '할 일', en: 'Task' })
export const SCHEDULE_PROMPT_PLACEHOLDER = localized({ ko: '예: 새 공고 3개 찾아 줘', en: 'e.g. Find 3 new postings' })
export const SCHEDULE_WHEN_LABEL = localized({ ko: '언제', en: 'When' })
export const SCHEDULE_HOUR_LABEL = localized({ ko: '시간', en: 'Time' })
export const SCHEDULE_ASK_NOTE = localized({ ko: '무언가를 바꾸기 전에는 꼭 먼저 물어봐요.', en: 'It always asks before changing anything.' })
export const SCHEDULE_TOGGLE_FAILED = localized({ ko: '바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.', en: 'Couldn’t change it. Please try again in a moment.' })
export const SCHEDULE_DELETE_FAILED = localized({ ko: '삭제하지 못했어요. 잠시 뒤에 다시 해 주세요.', en: 'Couldn’t delete it. Please try again in a moment.' })
export const SCHEDULE_PROMPT_MAX = 500
export const SCHEDULE_LIMIT_DEFAULT = 5
export const SCHEDULE_DEFAULT_HOUR = 9
export const SCHEDULE_DEFAULT_WEEKDAY = 1
export const SCHEDULE_LOADING_ROWS = 2
export const SCHEDULE_LOADING_LINES = [
  { width: '70%', height: 16 },
  { width: '35%', height: 12 },
] as const
export const SCHEDULE_PRESETS = [localized({ ko: '새 공고 3개 찾아 줘', en: 'Find 3 new postings' }), localized({ ko: '북마크한 공고 중 마감 임박한 공고 정리해 줘', en: 'Sum up my bookmarked postings that close soon' }), localized({ ko: '지원 현황 정리해 줘', en: 'Sum up my applications' })] as const
export const CADENCE_ITEMS: LabeledOption<ScheduleCadence>[] = [
  { key: 'DAILY', label: localized({ ko: '매일', en: 'Daily' }) },
  { key: 'WEEKDAYS', label: localized({ ko: '평일', en: 'Weekdays' }) },
  { key: 'WEEKLY', label: localized({ ko: '매주', en: 'Weekly' }) },
]
export const WEEKDAY_NAMES = localized({ ko: ['일', '월', '화', '수', '목', '금', '토'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] })
export const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const


export const NEW_FIELD = { regular: 44, xl: 52 } as const
export const NEW_FIELD_SHADOW = {
  light: '0 2px 8px rgba(0,0,0,.06), 0 0 0 .5px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.95)',
  dark: '0 2px 8px rgba(0,0,0,.35), 0 0 0 .5px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.16)',
} as const

export const BOT_TEXT = {
  weeklyAt: localized<(weekday: string, hour: string) => string>({ ko: (weekday, hour) => `매주 ${weekday}요일 ${hour}`, en: (weekday, hour) => `Every ${weekday} at ${hour}` }),
  cadenceAt: localized<(cadence: string, hour: string) => string>({ ko: (cadence, hour) => `${cadence} ${hour}`, en: (cadence, hour) => `${cadence} at ${hour}` }),
  daily: localized({ ko: '매일', en: 'Daily' }),
  weekdays: localized({ ko: '평일', en: 'Weekdays' }),
  busySkipped: localized({ ko: 'Bot이 다른 일을 하고 있어서 이번에는 건너뛰었어요', en: 'Skipped this time because the Bot was busy with another task' }),
  runFailed: localized({ ko: '지난번에 실행하지 못했어요', en: 'Couldn’t run last time' }),
  scheduleLimit: localized<(limit: number) => string>({ ko: (limit) => `예약은 ${limit}개까지 만들 수 있어요`, en: (limit) => `You can schedule up to ${limit} ${plural(limit, 'task')}` }),
  consentRequired: localized({ ko: 'Bot을 쓰려면 동의가 필요해요', en: 'Bots need your consent to work' }),
  scheduleFailed: localized({ ko: '예약하지 못했어요. 잠시 뒤에 다시 해 주세요.', en: 'Couldn’t schedule it. Please try again in a moment.' }),
  count: localized<(count: number) => string>({ ko: (count) => `${count}개`, en: (count) => String(count) }),
  deadlineOn: localized<(date: string) => string>({ ko: (date) => `${date} 마감`, en: (date) => `Closes ${date}` }),
  deleteConfirm: localized<(name: string) => string>({ ko: (name) => `${name} Bot을 삭제할까요?`, en: (name) => `Delete ${name} Bot?` }),
  allowedOn: localized<(date: string) => string>({ ko: (date) => `${date} 허용`, en: (date) => `Allowed ${date}` }),
  color: localized<(index: number) => string>({ ko: (index) => `색 ${index}`, en: (index) => `Color ${index}` }),
  unlimited: localized({ ko: '무제한', en: 'Unlimited' }),
  limitUnlimitedTitle: localized({ ko: 'Bot을 무제한으로 만들 수 있어요', en: 'You can create unlimited Bots' }),
  limitTitle: localized<(max: number) => string>({ ko: (max) => `Bot을 ${max}개까지 만들 수 있어요`, en: (max) => `You can create up to ${max} ${plural(max, 'Bot')}` }),
  limitUnlimitedBody: localized({ ko: '지금 플랜은 Bot 수에 제한이 없어요.', en: 'Your plan has no limit on Bots.' }),
  limitBody: localized<(max: number) => string>({ ko: (max) => `지금 플랜의 Bot ${max}개를 모두 쓰고 있어요.`, en: (max) => (max === 1 ? 'You’re using the 1 Bot on your plan.' : `You’re using all ${max} Bots on your plan.`) }),
  always: localized({ ko: '상시 채용', en: 'Always open' }),
  closesOn: localized<(date: string) => string>({ ko: (date) => `마감 ${date}`, en: (date) => `Closes ${date}` }),
  newcomer: localized({ ko: '신입 가능', en: 'Entry level OK' }),
  careerYears: localized<(years: string) => string>({ ko: (years) => `경력 ${years}년`, en: (years) => `${years} yrs experience` }),
  careerAtLeast: localized<(years: number) => string>({ ko: (years) => `경력 ${years}년 이상`, en: (years) => `${years}+ yrs experience` }),
  now: localized({ ko: '방금', en: 'Just now' }),
  minutesAgo: localized<(minutes: number) => string>({ ko: (minutes) => `${minutes}분 전`, en: (minutes) => `${minutes}m ago` }),
  hoursAgo: localized<(hours: number) => string>({ ko: (hours) => `${hours}시간 전`, en: (hours) => `${hours}h ago` }),
  botPrefix: 'Bot ',
  yesterday: localized({ ko: '어제', en: 'Yesterday' }),
  botSuffix: ' Bot',
  heroUnread: localized({ ko: 'Push Bot 대화 열기, 새 활동 있음', en: 'Open Push Bot chat, new activity' }),
  hero: localized({ ko: 'Push Bot 대화 열기', en: 'Open Push Bot chat' }),
  account: localized<(name: string) => string>({ ko: (name) => `계정 · ${name}`, en: (name) => `Account · ${name}` }),
  conversations: localized<(count: number) => string>({ ko: (count) => `대화 ${count}`, en: (count) => `Chats ${count}` }),
} as const

export const BOT_ERROR_COPY = {
  limitTitle: localized({ ko: 'Bot을 더 만들 수 없어요', en: 'Can’t create more Bots' }),
  limitBodyOf: localized<(plan: string, limit: number) => string>({ ko: (plan, limit) => `${plan}에서는 회사 Bot을 ${limit}개까지 만들 수 있어요.`, en: (plan, limit) => `${plan} lets you create up to ${limit} company ${plural(limit, 'Bot')}.` }),
  limitBody: localized({ ko: '플랜에서 만들 수 있는 회사 Bot 수에 도달했어요.', en: 'You’ve reached the company Bot limit for your plan.' }),
  protected: { title: localized({ ko: '지울 수 없어요', en: 'Can’t delete' }), body: localized({ ko: 'Push Bot은 지울 수 없어요.', en: 'Push Bot can’t be deleted.' }) },
  conflict: { title: localized({ ko: '다시 열어 주세요', en: 'Please reopen it' }), body: localized({ ko: '다른 곳에서 먼저 바뀌었어요.', en: 'It was changed somewhere else first.' }) },
  fallback: { title: localized({ ko: '처리하지 못했어요', en: 'Couldn’t process it' }), body: localized({ ko: '잠시 뒤에 다시 해 주세요.', en: 'Please try again in a moment.' }) },
} as const

export const HOME_PREVIEW_WIDTH = 300
export const HOME_BAR_MORPH_MS = 350
export const HOME_BAR_BIG_CONTROL = 44
export const COLOR_SHEET_ROW_SIZE = 6
export const ALLOWED_ROW_MIN = 64
export const PROFILE_SKELETON_MASCOT_RADIUS = 36
export const PROFILE_LOADING_MASCOT = PROFILE_HEAD.regular.mascot
export const SCHEDULE_ROW_MIN = 72
export const LIMIT_ROW_TILE = 44
export const LIMIT_ROW_ANDROID_TILE_RADIUS = 12
export const COLOR_ROW_DOT = 28
export const COLOR_ROW_RING = 2
export const COLOR_ROW_GAP = 3
export const RESULT_ROW_TITLE = 17
export const NEW_CTA = 56
export const NEW_CTA_XL = 64
export const NEW_CTA_FONT_XL = 21
export const NEW_CTA_CREATING_DIM = 0.75
export const POSTING_FIELD_DISABLED = 0.55
export const NEW_FIELD_XL_FONT = 19
export const NEW_FIELD_XL_LINE = 29
export const LIMIT_PLAN_ROW = 56
export const LIMIT_MASCOT = 64
export const LIMIT_OVERLAP = -14
export const LIMIT_DELETE_SECTION_GAP = 20
export const SWATCH_SIZE = 46
export const SWATCH_DOT = 34
export const SWATCH_RING = SWATCH_DOT + 10
export const NEW_PREVIEW = 120
export const NEW_PREVIEW_SUB = 14
export const NEW_PREVIEW_SUB_LINE = 20
export const POSTING_SEARCH_BAR = 6

export const PLAN_ORDER = ['FREE', 'PRO', 'ULTRA'] as const
export const EN_DASH = '–'
export const MASCOT_PRIORITY = ['help', 'done', 'work', 'think', 'idle'] as const satisfies readonly MascotState[]
export const WEEKDAY_ITEMS = WEEKDAY_ORDER.map((day) => ({ key: String(day), label: WEEKDAY_NAMES[day]! }))
export const DAY_HOURS = Array.from({ length: 24 }, (_, hour) => hour)
export const SCHEDULE_ERROR_COPY: Partial<Record<string, string>> = { CONSENT_REQUIRED: BOT_TEXT.consentRequired }
export const ROW_TIME_MINUTE_MS = 60_000
export const ROW_TIME_HOUR_MS = 60 * ROW_TIME_MINUTE_MS
export const ROW_TIME_DAY_MS = 24 * ROW_TIME_HOUR_MS
export const BOT_ERROR_KIND: Partial<Record<string, BotErrorKind>> = {
  BOT_LIMIT: 'limit',
  DEFAULT_BOT_PROTECTED: 'protected',
  REVISION_CONFLICT: 'conflict',
}

export const botChatInstantPath = (bot: BotAddress) => `/bots/${bot}?instant=1` as const
export const botChatAtPath = (id: BotId, messageId: string) => `/bots/${id}?at=${messageId}` as const
export const botCompaniesPath = (id: BotId) => `/bots/${id}/companies` as const
export const botAllowedPath = (id: BotId) => `/bots/${id}/allowed` as const
export const botSchedulesPath = (id: BotId) => `/bots/${id}/schedules` as const
export const botColorPath = (id: BotId) => `/bots/${id}/color` as const
export const botNewPath = (postingId?: string) => (postingId ? (`/bots/new?posting=${postingId}` as const) : ('/bots/new' as const))

export const PROFILE_ROW_PATH: Partial<Record<ProfileRow['id'], (t: ProfileRowTarget) => Href | null>> = {
  posting: (t) => (t.postingId ? postingPath(t.postingId) : null),
  fit: (t) => (t.postingId ? postingPath(t.postingId) : null),
  materials: (t) => materialsPath(t.id),
  allowed: (t) => botAllowedPath(t.id),
  companies: (t) => botCompaniesPath(t.id),
  schedules: (t) => botSchedulesPath(t.id),
  color: (t) => (t.company ? botColorPath(t.id) : null),
}

export const BOT_HOME_BAR_LAYOUT = {
  folderIconSize: 22,
  searchIconSize: 20,
  xIconSize: 20,
  rowLeft: 16,
  rowRight: 16,
  rowZIndex: 5,
  fieldPaddingRight: 6,
  hintLineHeightBig: 26,
}

export const BOT_HOME_ERROR_LAYOUT = { wrapPaddingTop: 48, wrapPaddingHorizontal: 36 }

export const BOT_HOME_HEADER_LAYOUT = { plusIconSize: 22, barZIndex: 4, nativeFadeZIndex: 4 }

export const BOT_HOME_HERO_LAYOUT = {
  wrapPaddingTop: 2,
  wrapPaddingHorizontal: 32,
  wrapPaddingBottom: 14,
  nameRowGap: 6,
  nameRowMarginTop: 10,
  dotWidth: 8,
  dotHeight: 8,
  dotBorderRadius: 4,
}

export const BOT_HOME_LOADING_LAYOUT = {
  skeletonRadius: 34,
  skeletonWidth: 72,
  skeletonHeight: 16,
  skeletonWidth2: 52,
  skeletonHeight2: 52,
  skeletonRadius2: 18,
  skeletonHeight3: 14,
  skeletonHeight4: 12,
  heroGap: 10,
  heroPaddingTop: 2,
  heroPaddingBottom: 14,
  rowGap: 14,
  rowPaddingVertical: 10,
  rowMinHeight: 76,
  captionMarginTop: 6,
}

export const BOT_HOME_MESSAGE_ROW_LAYOUT = { hitMinHeight: 76, bodyGap: 3 }

export const BOT_HOME_PREVIEW_LAYOUT = { mascotSize: 64, textNumberOfLines: 2, textNumberOfLines2: 5, titlesGap: 2 }

export const BOT_HOME_ROW_LAYOUT = { boxMinHeight: 76, bodyGap: 3 }

export const BOT_HOME_SECTION_TITLE_LAYOUT = { sectPaddingTop: 6, gapPaddingTop: 14 }

export const BOT_HOME_VIEW_LAYOUT = {
  linearGradientLocationsIos: 0.45,
  linearGradientLocations: 0.42,
  fadeHeightIos: 200,
  fadeHeight: 190,
  fadeZIndex: 3,
}

export const BOT_LIMIT_ROW_LAYOUT = { rowGap: 14, deleteHeight: 36, deletePaddingHorizontal: 14 }

export const BOT_NEW_CTA_LAYOUT = { spinnerSize: 18, ctaLabelXlLineHeight: 30 }

export const BOT_NEW_FORM_LAYOUT = { mainContentGap: 28, fieldWrapPaddingTop: 28 }

export const BOT_NEW_HEADER_LAYOUT = { glassButtonIconSize: 20, headerPaddingTop: 14, titleXlFontSize: 22, titleXlLineHeight: 30 }

export const BOT_PREVIEW_LAYOUT = {
  wordClampTextLines: 2,
  previewPaddingTop: 2,
  previewNameWrapMaxWidth: 320,
  previewNameFontSize: 24,
  previewNameLineHeight: 32,
}

export const COLOR_SWATCH_LAYOUT = { ringOnBorderWidth: 2 }

export const LIMIT_BODY_LAYOUT = {
  limitHeadGap: 10,
  limitHeadPaddingTop: 28,
  limitHeadPaddingHorizontal: 36,
  limitMascotsMarginBottom: 6,
  planRowGap: 10,
}

export const LINK_RESULT_LAYOUT = { textNumberOfLines: 2, rowTitleGap: 2, rowTitlePaddingVertical: 14 }

export const POSTING_FIELD_LAYOUT = {
  searchIconSize: 20,
  xIconSize: 12,
  clearHitWidth: 44,
  clearHitHeight: 44,
  clearHitMarginRight: -14,
  clearDotWidth: 20,
  clearDotHeight: 20,
  clearDotBorderRadius: 10,
}

export const POSTING_RESULT_LAYOUT = { rowTitleGap: 2, rowTitlePaddingVertical: 14 }

export const POSTING_SEARCH_LAYOUT = { notePaddingHorizontal: 32, notePaddingBottom: 28, linkWaitPaddingTop: 14, barHeight: 12 }

export const SEARCH_INPUT_BAR_LAYOUT = {
  searchIconSize: 20,
  spinnerSize: 18,
  glassButtonIconSize: 20,
  searchBarGap: 10,
  searchBarPaddingBottom: 10,
}

export const BOT_ALLOWED_SHEET_LAYOUT = { siteGap: 2 }

export const BOT_COLOR_SHEET_LAYOUT = { rowsGap: 2 }

export const BOT_PROFILE_FAILED_LAYOUT = { failedPaddingHorizontal: 36 }

export const BOT_PROFILE_HEAD_LAYOUT = { textNumberOfLines: 2, headPaddingHorizontal: 28, headMascotMarginBottom: 6, nameMaxWidth: 330 }

export const BOT_PROFILE_LOADING_LAYOUT = {
  skeletonWidth: 120,
  skeletonHeight: 22,
  skeletonWidth2: 180,
  skeletonHeight2: 14,
  headPaddingHorizontal: 28,
  skeletonMascotMarginBottom: 10,
  skeletonSubMarginTop: 6,
  skeletonRowMinHeight: 56,
}

export const BOT_PROFILE_ROW_LAYOUT = {
  chevIconSize: 16,
  colorRowMinHeight: 56,
  colorTrailGap: 2,
  colorDotWidth: 22,
  colorDotHeight: 22,
  colorDotBorderRadius: 11,
}

export const COLOR_ROW_LAYOUT = { rowGap: 6, hitWidth: 44, hitHeight: 44 }

export const SCHEDULE_ROW_LAYOUT = { textNumberOfLines: 2, bodyGap: 2 }


export const ACTION_ICON = { add: 'plus', back: 'back', close: 'x' } as const
