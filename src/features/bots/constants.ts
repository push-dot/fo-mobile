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

export const FAILED_LINE = '작업을 끝내지 못했어요. 다시 시도해 주세요.'

export const MASCOT_LABEL = {
  help: '확인 필요',
  done: '완료 안 읽음',
  work: '작업 중',
  think: '생각 중',
  idle: '대기',
} as const

export const MASCOT_SPOKEN = {
  help: '확인 필요',
  done: '완료, 안 읽음',
  work: '작업 중',
  think: '생각 중',
  idle: '대기',
} as const

export const HOME_MENU = [
  { key: 'profile', label: 'Bot 프로필 보기', destructive: false },
  { key: 'find', label: '채팅에서 찾기', destructive: false },
  { key: 'read', label: '읽음으로 표시', destructive: false },
  { key: 'mute', label: '알림 끄기', destructive: false },
  { key: 'delete', label: '삭제', destructive: true },
] as const

export const PUSH_MENU_KEYS = ['find', 'read'] as const
export const UNMUTE_LABEL = '알림 켜기'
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

export const RETRY_LABEL = '다시 시도'
export const CLOSE_LABEL = '닫기'
export const CANCEL_LABEL = '취소'
export const BACK_LABEL = '뒤로'
export const CLEAR_LABEL = '지우기'
export const DELETE_LABEL = '삭제'
export const LOAD_ERROR_BODY = '인터넷 연결을 확인하고 다시 시도해 주세요.'
export const SEARCH_EMPTY = '검색 결과가 없어요'
export const SEARCH_CLOSE = '검색 닫기'
export const MATERIALS_LABEL = '자료'

export const SHEET_TITLE = 'Bot 만들기'
export const NAME_PLACEHOLDER = '이름'
export const SEARCH_PLACEHOLDER = '회사, 공고, 링크로 찾아보세요'
export const LINK_BAD = '공고를 찾지 못한 링크예요.\n채용 공고 링크를 붙여 넣어 주세요.'
export const LINK_CHECKING_LABEL = '링크를 확인하는 중'
export const CREATE_LABEL = '만들기'
export const CREATING_LABEL = '만드는 중'
export const CREATE_ERROR_TITLE = 'Bot을 만들지 못했어요'
export const CREATE_ERROR_BODY = '잠시 후 다시 시도해 주세요.'
export const CURRENT_PLAN = '지금 플랜'
export const UPGRADE_LABEL = '플랜 업그레이드'
export const ORGANIZE_LABEL = 'Bot 삭제하기'
export const DELETE_HINT = '하나를 삭제하면 새로 만들 수 있어요.'
export const LIMIT_MASCOTS = ['teal', 'amber', 'pink'] as const

export const HOME_LOADING_LABEL = 'Bot 목록을 불러오는 중이에요'
export const HOME_ERROR_TITLE = 'Bot 목록을 불러오지 못했어요'
export const NEW_BOT_LABEL = '새 회사 Bot 만들기'
export const SEARCH_LABEL = '검색'
export const SEARCH_HINT = 'Bot 이름이나 대화 내용으로 찾아보세요'
export const HERO_NAME = 'Push Bot'
export const PREVIEW_EMPTY = '아직 나눈 대화가 없어요'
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

export const PROFILE_LOADING_LABEL = 'Bot 프로필을 불러오는 중이에요'
export const PROFILE_ERROR_TITLE = 'Bot 정보를 불러오지 못했어요'
export const COLOR_TITLE = 'Bot 색'
export const COLOR_ROW = '색'
export const COLOR_A11Y = 'Bot 색 바꾸기'
export const DONE_LABEL = '적용'
export const DELETE_ROW = 'Bot 삭제'
export const DELETE_BODY = '기록이 지워지고 되돌릴 수 없어요.'
export const COMPANIES_ROW = '회사'
export const NOTIFY_LABEL = '알림'
export const POSTING_LABEL = '공고'
export const FIT_LABEL = '적합도'
export const ALLOWED_ROW = '허용한 사이트'
export const ALLOWED_BODY = 'Bot이 묻지 않고 읽는 사이트예요.'
export const REVOKE_LABEL = '허용 해제'
export const ALWAYS_LABEL = '상시 채용'
export const SITE_KIND = { posting: '채용 공고', company: '회사 소개' } as const
export const PROFILE_LOADING_GROUPS: readonly (readonly number[])[] = [[60, 80], [60], [40, 60], [80]]
export const PROFILE_HEAD = {
  regular: { mascot: 104, name: 22, nameLine: 30, sub: 13, subLine: 18 },
  xl: { mascot: 80, name: 28, nameLine: 36, sub: 17, subLine: 24 },
} as const

export const SCHEDULES_ROW = '예약한 일'
export const SCHEDULES_EMPTY_TITLE = '아직 예약한 일이 없어요'
export const SCHEDULES_EMPTY_BODY = '정한 시간마다 Bot이 알아서 일하고 끝나면 알려 드려요.'
export const SCHEDULES_ERROR = '예약한 일을 불러오지 못했어요.'
export const SCHEDULE_ADD = '새로 예약하기'
export const SCHEDULE_SAVE = '예약하기'
export const SCHEDULE_PROMPT_LABEL = '할 일'
export const SCHEDULE_PROMPT_PLACEHOLDER = '예: 새 공고 3개 찾아 줘'
export const SCHEDULE_WHEN_LABEL = '언제'
export const SCHEDULE_HOUR_LABEL = '시간'
export const SCHEDULE_ASK_NOTE = '무언가를 바꾸기 전에는 꼭 먼저 물어봐요.'
export const SCHEDULE_TOGGLE_FAILED = '바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.'
export const SCHEDULE_DELETE_FAILED = '삭제하지 못했어요. 잠시 뒤에 다시 해 주세요.'
export const SCHEDULE_PROMPT_MAX = 500
export const SCHEDULE_LIMIT_DEFAULT = 5
export const SCHEDULE_DEFAULT_HOUR = 9
export const SCHEDULE_DEFAULT_WEEKDAY = 1
export const SCHEDULE_LOADING_ROWS = 2
export const SCHEDULE_LOADING_LINES = [
  { width: '70%', height: 16 },
  { width: '35%', height: 12 },
] as const
export const SCHEDULE_PRESETS = ['새 공고 3개 찾아 줘', '북마크한 공고 중 마감 임박한 공고 정리해 줘', '지원 현황 정리해 줘'] as const
export const CADENCE_ITEMS: LabeledOption<ScheduleCadence>[] = [
  { key: 'DAILY', label: '매일' },
  { key: 'WEEKDAYS', label: '평일' },
  { key: 'WEEKLY', label: '매주' },
]
export const WEEKDAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'] as const
export const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const


export const NEW_FIELD = { regular: 44, xl: 52 } as const
export const NEW_FIELD_SHADOW = {
  light: '0 2px 8px rgba(0,0,0,.06), 0 0 0 .5px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.95)',
  dark: '0 2px 8px rgba(0,0,0,.35), 0 0 0 .5px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.16)',
} as const

export const BOT_TEXT = {
  am: '오전',
  pm: '오후',
  hourUnit: '시',
  weekly: '매주 ',
  weekday: '요일 ',
  daily: '매일',
  weekdays: '평일',
  busySkipped: 'Bot이 다른 일을 하고 있어서 이번에는 건너뛰었어요',
  runFailed: '지난번에 실행하지 못했어요',
  scheduleLimitHead: '예약은 ',
  scheduleLimitTail: '개까지 만들 수 있어요',
  consentRequired: 'Bot을 쓰려면 동의가 필요해요',
  scheduleFailed: '예약하지 못했어요. 잠시 뒤에 다시 해 주세요.',
  count: '개',
  month: '월 ',
  day: '일',
  deadlineTail: ' 마감',
  deleteConfirm: ' Bot을 삭제할까요?',
  allowedTail: ' 허용',
  color: '색 ',
  unlimited: '무제한',
  limitUnlimitedTitle: 'Bot을 무제한으로 만들 수 있어요',
  limitTitleHead: 'Bot을 ',
  limitTitleTail: '개까지 만들 수 있어요',
  limitUnlimitedBody: '지금 플랜은 Bot 수에 제한이 없어요.',
  limitBodyHead: '지금 플랜의 Bot ',
  limitBodyTail: '개를 모두 쓰고 있어요.',
  always: '상시 채용',
  deadline: '마감 ',
  newcomer: '신입 가능',
  career: '경력 ',
  years: '년',
  yearsOrMore: '년 이상',
  now: '방금',
  minutesAgo: '분 전',
  hoursAgo: '시간 전',
  botPrefix: 'Bot ',
  yesterday: '어제',
  botSuffix: ' Bot',
  heroUnread: 'Push Bot 대화 열기, 새 활동 있음',
  hero: 'Push Bot 대화 열기',
  account: '계정 · ',
  conversations: '대화 ',
} as const

export const BOT_ERROR_COPY = {
  limitTitle: 'Bot을 더 만들 수 없어요',
  limitBodyMid: '에서는 회사 Bot을 ',
  limitBodyTail: '개까지 만들 수 있어요.',
  limitBody: '플랜에서 만들 수 있는 회사 Bot 수에 도달했어요.',
  protected: { title: '지울 수 없어요', body: 'Push Bot은 지울 수 없어요.' },
  conflict: { title: '다시 열어 주세요', body: '다른 곳에서 먼저 바뀌었어요.' },
  fallback: { title: '처리하지 못했어요', body: '잠시 뒤에 다시 해 주세요.' },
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

export const SCHEDULE_HALF_DAY_HOURS = 12

export const ACTION_ICON = { add: 'plus', back: 'back', close: 'x' } as const
