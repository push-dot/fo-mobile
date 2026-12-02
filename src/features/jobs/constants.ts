import { CAREER_YEARS, EMPLOYMENT_TYPES, JOB_CATEGORIES } from '@push/api-client'
import { spacing } from '@push/design-system'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { hitSlopTo } from '@/theme/hit-target'
import { type } from '@/theme/tokens'
import type { FilterKey, Filters, LabeledOption, PostingSort, SectionCopy, SectionKind } from './types'

export { CAREER_YEARS, EMPLOYMENT_TYPES, JOB_CATEGORIES }

export const POSTING_PAGE_LIMIT = 20
export const CARD_RADIUS = 20
export const GRID_SKELETON_CARDS = 4
export const JOBS_EMPTY_LINES = ['조건에 맞는 공고가 없어요.', '필터를 줄여 보세요.'] as const
export const RESET_FILTERS_LABEL = '필터 초기화'

export const FILTER_KEYS: FilterKey[] = ['category', 'skills', 'careerYears', 'location', 'employmentType']

export const LONG_FILTER_KINDS: FilterKey[] = ['skills', 'location']
export const CHIP_FILTER_KINDS: FilterKey[] = ['category', 'careerYears', 'employmentType']

export const POSTING_SORTS: LabeledOption<PostingSort>[] = [
  { key: 'latest', label: '최신순' },
  { key: 'deadline', label: '마감 임박순' },
  { key: 'popular', label: '인기순' },
]

export const FILTER_TITLES: Record<FilterKey, string> = {
  category: '직군',
  skills: '기술 스택',
  careerYears: '경력',
  location: '지역',
  employmentType: '고용형태',
}

export const POPULAR_SKILL_COUNT = 5

export const SKILL_CATALOG = [
  'Java', 'Kotlin', 'Spring Boot', 'JPA', 'MySQL', 'PostgreSQL', 'Redis', 'Kafka', 'AWS', 'Kubernetes', 'Docker',
  'Go', 'gRPC', 'Node.js', 'TypeScript', 'JavaScript', 'React', 'Vue', 'Next.js', 'Swift', 'SwiftUI', 'Android',
  'Python', 'PyTorch', 'SQL', 'C++', 'Figma',
]

export const SECTION_KINDS: readonly SectionKind[] = ['latest', 'deadline', 'popular']

export const SECTIONS: Record<SectionKind, SectionCopy> = {
  latest: { title: '새로 올라온 공고', description: '최근에 올라온 공고부터 보여드려요' },
  deadline: { title: '마감 임박 공고', description: '일주일 안에 마감되는 공고예요' },
  popular: { title: '이번 주 많이 본 공고', description: '이번 주에 사람들이 많이 본 공고예요' },
}

export const APPLY_DOC_LIMIT = 100

export const CONTACT_TITLE = '연락받을 정보를 확인해 주세요'
export const CONTACT_PHONE = '휴대폰 번호'
export const CONTACT_EMAIL = '이메일'
export const CONTACT_SEND = '인증번호 받기'
export const CONTACT_RESEND = '인증번호 다시 받기'
export const CONTACT_CODE = '인증번호 6자리'
export const CONTACT_CONFIRM = '확인'
export const CONTACT_DONE = '인증했어요'
export const CONTACT_CODE_SENT = '인증번호를 보냈어요'
export const CONTACT_LOGIN_EMAIL = '로그인한 이메일'
export const CONTACT_CHANGE = '변경하기'
export const CONTACT_FIELD_HEIGHT = 52
export const CONTACT_CONTINUE = '지원 계속하기'
export const CONTACT_TAKEN_TITLE = '이 번호로 가입한 다른 계정이 있어요'
export const CONTACT_TAKEN_BODY = '그 계정의 서류와 파일을 지금 계정으로 옮기고 번호를 연결할까요? 그 계정은 탈퇴돼요.'
export const CONTACT_TAKEN_MOVE = '옮기고 연결하기'
export const CONTACT_TAKEN_PHONE_BODY = '번호를 지금 계정에 연결할까요? 그 계정의 서류와 파일은 옮기지 않아요.'
export const CONTACT_TAKEN_PHONE_MOVE = '번호만 연결하기'
export const CONTACT_TAKEN_CLOSE = '닫기'
export const CONTACT_CODE_INVALID = '인증번호가 맞지 않아요'
export const CONTACT_CODE_EXPIRED = '인증번호 시간이 지났어요. 다시 받아 주세요'
export const CONTACT_TRY_AGAIN = '잠시 후 다시 시도해 주세요.'
export const CONTACT_MAIL_SENT_SUFFIX = '로 인증번호를 보냈어요'
export const CONTACT_COOLDOWN_SUFFIX = '초 뒤에 다시 받을 수 있어요'
export const MOVED_TEMPLATE = { documents: '서류 ', files: '개와 파일 ', tail: '개를 옮겼어요' } as const

export const EMPTY: Filters = { category: [], skills: [], careerYears: [], location: [], employmentType: [] }
export const DEFAULT_SORT: PostingSort = 'latest'
export const SIDOS = ['서울', '경기', '인천', '부산', '대전', '원격', '대구', '광주', '울산', '세종', '강원', '제주'] as const
export const REMOTE_SIDO = '원격'
export const SIDO_ALL_SUFFIX = ' 전체'
export const MAX_REGIONS = 5
export const REGION_ROW = { height: 46, gap: spacing[1], sidoWidth: 112 } as const
export const COUNT_LOCALE = 'en-US'
export const MORE_SUFFIX = ' 외 '
export const TITLE_JOINER = ' · '

export const BOOKMARK_KEYS = [QUERY_KEYS.postings.all, QUERY_KEYS.search.postings, QUERY_KEYS.me.bookmarks] as const

export const CONTACT_ROUTE = '/contact'
export const JOB_FILTER_ROUTE = '/job-filter'
export const PORTFOLIO_KIND = 'PORTFOLIO'
export const AI_ORIGIN = 'AI'
export const MONTH_DAY = { month: '월 ', day: '일' } as const

export const BOOKMARK_LABEL = '북마크'
export const UNBOOKMARK_LABEL = '북마크 해제'
export const BOOKMARK_ACTION = 'bookmark'
export const SHARE_LABEL = '공유'
export const SEND_TO_BOT = 'Bot한테 보내기'
export const APPLY_LABEL = '지원하기'
export const APPLIED_LABEL = '지원 완료'
export const APPLY_TITLE = '어떤 서류로 지원할까요?'
export const APPLY_PENDING = '지원하는 중…'
export const APPLY_SUBMIT = '이 서류로 지원하기'
export const APPLY_DONE = '지원했어요'
export const APPLY_FAILED = { title: '지원하지 못했어요', body: '잠시 후 다시 시도해 주세요.' } as const
export const CLOSE_LABEL = '닫기'
export const JOBS_TITLE = '채용공고'
export const SEARCH_LABEL = '검색'
export const ALL_LABEL = '전체'
export const SORT_PREFIX = '정렬, '
export const SHOW_POSTINGS = '공고 보기'
export const SHOW_POSTINGS_COUNT = { head: '공고 ', tail: '개 보기' } as const
export const POSTINGS_COUNT = { head: '공고 ', tail: '개' } as const
export const POSTINGS_LOAD_FAILED = ['공고를 불러오지 못했어요.', '잠시 후 다시 열어 주세요.'] as const
export const RESET_LABEL = '초기화'
export const SKILL_SEARCH_PLACEHOLDER = '기술 검색'
export const SKILL_COPY = { found: '검색 결과', none: '맞는 기술이 없어요. 다른 이름으로 찾아보세요.', selected: '선택한 기술', mine: '내 프로필 기술', popular: '많이 찾는 기술' } as const
export const PHONE_PLACEHOLDER = '010-1234-5678'
export const EMAIL_PLACEHOLDER = 'name@example.com'
export const MOVED_NONE = '번호를 연결했어요'
export const BLANK_LINE = ' '

export const CHIP_SHEET_ACTION_GAP = 26
export const REGION_SLOT = 44
export const CONTACT_SIDE_PADDING = 18
export const DETAIL_CTA_HEIGHT = 14 + 56 + 6
export const JOB_CARD = { width: 200, mediaRatio: 136 / 200, shade: 0.55, shadeHeight: 70, bookmark: 30, bookmarkInset: 8, initialSize: 52, initialLine: 76 } as const
export const GRID = { padding: spacing[5], gap: spacing[3], rowGap: 34, metaHeight: 80, mediaRatio: 0.68, bottom: 32 } as const
export const END_REACHED_THRESHOLD = 0.5
export const SCROLL_THROTTLE = 64

export const CHIP_FILTER_OPTIONS: Record<'category' | 'careerYears' | 'employmentType', LabeledOption[]> = {
  category: JOB_CATEGORIES,
  careerYears: CAREER_YEARS,
  employmentType: EMPLOYMENT_TYPES,
}
export const RESET_HIT_SIDE = 12

export const REGION_LIST_HEIGHT = SIDOS.length * REGION_ROW.height + (SIDOS.length - 1) * REGION_ROW.gap
export const NO_MOVE = { documents: 0, files: 0 } as const
export const JOB_CARD_GRADIENT = { start: { x: 0.13, y: -0.16 }, end: { x: 0.87, y: 1.16 } } as const
export const RESET_HIT = { ...hitSlopTo(type.c1.lineHeight), left: RESET_HIT_SIDE, right: RESET_HIT_SIDE }
export const CONTACT_CODE_ERRORS = new Map<string, string>([
  ['PHONE_CODE_INVALID', CONTACT_CODE_INVALID],
  ['EMAIL_CODE_INVALID', CONTACT_CODE_INVALID],
  ['PHONE_CODE_EXPIRED', CONTACT_CODE_EXPIRED],
  ['EMAIL_CODE_EXPIRED', CONTACT_CODE_EXPIRED],
])

export const CONTACT_LOGIN_EMAIL_LAYOUT = { boxPaddingVertical: 6 }

export const DOC_ROW_LAYOUT = {
  rowMinHeight: 56,
  radioWidth: 22,
  radioHeight: 22,
  radioBorderRadius: 11,
  radioOnBorderWidth: 7,
  radioOffBorderWidth: 2,
}

export const FILTER_ROW_LAYOUT = { checkIconSize: 16 }

export const FILTER_SHEET_BODY_LAYOUT = { bodyGap: 14, optionsGap: 14, headerCompactMinHeight: 52 }

export const JOB_CARD_LAYOUT = { bookmarkIconSize: 16, cardGap: 10, initialLetterSpacing: -2, metaGap: 2 }

export const POSTING_CARD_SKELETON_LAYOUT = {
  skeletonWidth: 32,
  skeletonHeight: 32,
  skeletonWidth2: 72,
  skeletonHeight2: 12,
  skeletonHeight3: 16,
  skeletonWidth3: 64,
  skeletonWidth4: 40,
  skeletonHeight4: 20,
}

export const POSTING_GRID_LAYOUT = { columns: 2 }

export const HEX_COLOR = { channelStarts: [1, 3, 5], channelWidth: 2, radix: 16 }
