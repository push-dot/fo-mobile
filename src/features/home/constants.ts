import { localized } from '@/shared/i18n'
import type { Posting } from '@push/api-client'
import { glow } from '@/theme/tokens'
import type { SectionKind } from '@/features/jobs'
import type { HomePostingCard, HomeShortcut } from './types'
import { ROUTES } from '@/shared/navigation/routes'

export const HOME_SECTION_KINDS = ['latest', 'deadline', 'popular'] as const satisfies readonly SectionKind[]
export const HYDRATED_QUERY_UPDATED_AT = 0

export const HOME_POSTING_LIMIT = 10
export const SECTION_ERROR_LINES = [localized({ ko: '공고를 불러오지 못했어요.', en: 'Couldn’t load postings.' }), localized({ ko: '잠시 후 다시 열어 주세요.', en: 'Please reopen in a moment.' })] as const
export const SECTION_RETRY_LABEL = localized({ ko: '다시 시도', en: 'Try again' })
export const SECTION_SEE_ALL_LABEL = localized({ ko: '전체보기', en: 'See all' })
export const SECTION_SKELETON_CARDS = 2
export const HOME_SKELETON_SECTIONS = 2
export const SECTION_SKELETON_CARD_WIDTH = 200
export const SECTION_CARD_ESTIMATE = 200

export const HOME_SEARCH_LABEL = localized({ ko: '검색', en: 'Search' })
export const BOOKMARKS_TITLE = localized({ ko: '북마크', en: 'Bookmarks' })
export const MY_ACTIVITY_TITLE = localized({ ko: '내 활동', en: 'My activity' })

export const BOOKMARKS_PATH = '/bookmarks'
export const MY_ACTIVITY_PATH = '/my-activity'
export const SECTION_PATH_PREFIX = '/section/'

export const SHORTCUTS: HomeShortcut[] = [
  { label: localized({ ko: '채용공고', en: 'Jobs' }), icon: 'brief', glow: glow.ac, opacity: 0.3, href: ROUTES.jobs },
  { label: BOOKMARKS_TITLE, icon: 'bookmark', glow: glow.orange, opacity: 0.28, href: BOOKMARKS_PATH },
  { label: MY_ACTIVITY_TITLE, icon: 'chart', glow: glow.green, opacity: 0.26, href: MY_ACTIVITY_PATH },
]

export const HOME_SNAPSHOT_VERSION = 2
export const HOME_SNAPSHOT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000
export const HOME_SNAPSHOT_DIR = 'home-snapshots'
export const HOME_SNAPSHOT_PERSIST_DELAY_MS = 400
export const SPLASH_SNAPSHOT_TIMEOUT_MS = 2000

export const HOME_SNAPSHOT_POSTING_DEFAULTS: Omit<Posting, keyof HomePostingCard> = {
  jobCategory: 'dev',
  skills: [],
  employmentType: 'full_time',
  deadline: null,
  applied: false,
  sourceUrl: null,
  createdAt: '',
}

export const SECTION_SKELETON_LAYOUT = { skeletonWidth: 140, skeletonHeight: 20, skeletonWidth2: 48, skeletonHeight2: 12 }

export const SECTION_LAYOUT = { pressableHitSlop: 14, chevIconSize: 14, listGap: 14 }

export const SHORTCUT_LAYOUT = {
  icon3DSize: 52,
  cardMinHeight: 100,
  cardPadding: 14,
  cardBorderRadius: 22,
  pressedTransformScale: 0.97,
  labelPaddingBottom: 40,
  iconRight: 6,
  iconBottom: 9,
}
