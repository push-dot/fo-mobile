export const SRC_ROOT = new URL('../../../', import.meta.url)

export const SKIPPED_DIRS = ['__tests__', 'mock', 'dev']

export const KOREAN_ON_PURPOSE = [
  'jobs/constants.ts SIDOS',
  'jobs/constants.ts REMOTE_SIDO',
  'jobs/constants.ts SKILL_CATALOG',
  'my/constants.ts SKILL_CATALOG',
  'my/constants.ts HUB_SECTION_ALIASES',
  'my/constants.ts LANGS',
  'my/constants.ts SETTINGS_PICKS.locale',
  'chat/constants.ts REVIEW_UNIT',
  'chat/constants.ts QUEUED_STATUS_TEXT',
  'chat/constants.ts QUEUE_STATUS_PREFIX',
  'chat/constants.ts APPLY_SUFFIX',
  'chat/constants.ts STATUS_COPY.storedThinking',
  'utils/constants.ts HANGUL_RANGE',
  'auth/constants.ts APP_LEGAL_DOCUMENTS',
  'auth/constants.ts TERM_DOCUMENTS',
  'my/constants.ts BUSINESS_LINES',
]

export const HANGUL = /[가-힣]/

export const SAMPLE_ARGS = [1, 2, 3]

export const SAMPLE_DATE = new Date(2026, 2, 4, 21, 5)

export const KO_SCREEN = { settings: '설정', general: '일반', logout: '로그아웃', home: '홈', monthDay: '3월 4일', clock: '오후 9:05' }

export const EN_SCREEN = { settings: 'Settings', general: 'General', logout: 'Sign out', home: 'Home', monthDay: 'Mar 4', clock: '9:05 PM' }

export const PLATFORM_THEME = { tabBarHeight: 0, safeBottom: 0 }
