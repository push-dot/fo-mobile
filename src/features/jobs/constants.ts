import { CAREER_YEARS, EMPLOYMENT_TYPES, JOB_CATEGORIES, localized, plural } from '@/shared/i18n'
import { spacing } from '@push/design-system'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { hitSlopTo } from '@/theme/hit-target'
import { type } from '@/theme/tokens'
import type { FilterKey, Filters, LabeledOption, PostingSort, SectionCopy, SectionKind } from './types'

export { CAREER_YEARS, EMPLOYMENT_TYPES, JOB_CATEGORIES }

export const POSTING_PAGE_LIMIT = 20
export const CARD_RADIUS = 20
export const GRID_SKELETON_CARDS = 4
export const JOBS_EMPTY_LINES = [localized({ ko: '조건에 맞는 공고가 없어요.', en: 'No postings match your filters.' }), localized({ ko: '필터를 줄여 보세요.', en: 'Try fewer filters.' })] as const
export const RESET_FILTERS_LABEL = localized({ ko: '필터 초기화', en: 'Reset filters' })

export const FILTER_KEYS: FilterKey[] = ['category', 'skills', 'careerYears', 'location', 'employmentType']

export const LONG_FILTER_KINDS: FilterKey[] = ['skills', 'location']
export const CHIP_FILTER_KINDS: FilterKey[] = ['category', 'careerYears', 'employmentType']

export const POSTING_SORTS: LabeledOption<PostingSort>[] = [
  { key: 'latest', label: localized({ ko: '최신순', en: 'Latest' }) },
  { key: 'deadline', label: localized({ ko: '마감 임박순', en: 'Closing soon' }) },
  { key: 'popular', label: localized({ ko: '인기순', en: 'Popular' }) },
]

export const FILTER_TITLES: Record<FilterKey, string> = {
  category: localized({ ko: '직군', en: 'Job family' }),
  skills: localized({ ko: '기술 스택', en: 'Tech stack' }),
  careerYears: localized({ ko: '경력', en: 'Experience' }),
  location: localized({ ko: '지역', en: 'Region' }),
  employmentType: localized({ ko: '고용형태', en: 'Employment type' }),
}

export const POPULAR_SKILL_COUNT = 5

export const SKILL_CATALOG = [
  'Java', 'Kotlin', 'Spring Boot', 'JPA', 'MySQL', 'PostgreSQL', 'Redis', 'Kafka', 'AWS', 'Kubernetes', 'Docker',
  'Go', 'gRPC', 'Node.js', 'TypeScript', 'JavaScript', 'React', 'Vue', 'Next.js', 'Swift', 'SwiftUI', 'Android',
  'Python', 'PyTorch', 'SQL', 'C++', 'Figma',
]

export const SECTION_KINDS: readonly SectionKind[] = ['latest', 'deadline', 'popular']

export const SECTIONS: Record<SectionKind, SectionCopy> = {
  latest: { title: localized({ ko: '새로 올라온 공고', en: 'New postings' }), description: localized({ ko: '최근에 올라온 공고부터 보여드려요', en: 'Showing the newest postings first' }) },
  deadline: { title: localized({ ko: '마감 임박 공고', en: 'Closing soon' }), description: localized({ ko: '일주일 안에 마감되는 공고예요', en: 'Postings closing within a week' }) },
  popular: { title: localized({ ko: '이번 주 많이 본 공고', en: 'Most viewed this week' }), description: localized({ ko: '이번 주에 사람들이 많이 본 공고예요', en: 'Postings people viewed most this week' }) },
}

export const APPLY_DOC_LIMIT = 100

export const CONTACT_TITLE = localized({ ko: '연락받을 정보를 확인해 주세요', en: 'Check your contact info' })
export const CONTACT_PHONE = localized({ ko: '휴대폰 번호', en: 'Phone number' })
export const CONTACT_EMAIL = localized({ ko: '이메일', en: 'Email' })
export const CONTACT_SEND = localized({ ko: '인증번호 받기', en: 'Get code' })
export const CONTACT_RESEND = localized({ ko: '인증번호 다시 받기', en: 'Resend code' })
export const CONTACT_CODE = localized({ ko: '인증번호 6자리', en: '6-digit code' })
export const CONTACT_CONFIRM = localized({ ko: '확인', en: 'OK' })
export const CONTACT_DONE = localized({ ko: '인증했어요', en: 'Verified' })
export const CONTACT_CODE_SENT = localized({ ko: '인증번호를 보냈어요', en: 'Code sent' })
export const CONTACT_LOGIN_EMAIL = localized({ ko: '로그인한 이메일', en: 'Signed-in email' })
export const CONTACT_CHANGE = localized({ ko: '변경하기', en: 'Change' })
export const CONTACT_FIELD_HEIGHT = 52
export const CONTACT_CONTINUE = localized({ ko: '지원 계속하기', en: 'Continue applying' })
export const CONTACT_TAKEN_TITLE = localized({ ko: '이 번호로 가입한 다른 계정이 있어요', en: 'Another account uses this number' })
export const CONTACT_TAKEN_BODY = localized({ ko: '그 계정의 서류와 파일을 지금 계정으로 옮기고 번호를 연결할까요? 그 계정은 탈퇴돼요.', en: 'Move that account’s documents and files to this account and link the number? That account will be deleted.' })
export const CONTACT_TAKEN_MOVE = localized({ ko: '옮기고 연결하기', en: 'Move and link' })
export const CONTACT_TAKEN_PHONE_BODY = localized({ ko: '번호를 지금 계정에 연결할까요? 그 계정의 서류와 파일은 옮기지 않아요.', en: 'Link the number to this account? That account’s documents and files won’t be moved.' })
export const CONTACT_TAKEN_PHONE_MOVE = localized({ ko: '번호만 연결하기', en: 'Link number only' })
export const CONTACT_TAKEN_CLOSE = localized({ ko: '닫기', en: 'Close' })
export const CONTACT_CODE_INVALID = localized({ ko: '인증번호가 맞지 않아요', en: 'That code doesn’t match' })
export const CONTACT_CODE_EXPIRED = localized({ ko: '인증번호 시간이 지났어요. 다시 받아 주세요', en: 'The code expired. Please get a new one' })
export const CONTACT_TRY_AGAIN = localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' })
export const CONTACT_MAIL_SENT = localized<(email: string) => string>({ ko: (email) => `${email}로 인증번호를 보냈어요`, en: (email) => `We sent a code to ${email}` })
export const CONTACT_COOLDOWN = localized<(sec: number) => string>({ ko: (sec) => `${sec}초 뒤에 다시 받을 수 있어요`, en: (sec) => `You can request again in ${sec}s` })
export const MOVED_TEMPLATE = localized<(documents: number, files: number) => string>({ ko: (documents, files) => `서류 ${documents}개와 파일 ${files}개를 옮겼어요`, en: (documents, files) => `Moved ${documents} ${plural(documents, 'document')} and ${files} ${plural(files, 'file')}` })

export const EMPTY: Filters = { category: [], skills: [], careerYears: [], location: [], employmentType: [] }
export const DEFAULT_SORT: PostingSort = 'latest'
export const SIDOS = ['서울', '경기', '인천', '부산', '대전', '원격', '대구', '광주', '울산', '세종', '강원', '제주'] as const
export const REMOTE_SIDO = '원격'
export const SIDO_EN: Readonly<Record<string, string>> = {
  서울: 'Seoul',
  경기: 'Gyeonggi',
  인천: 'Incheon',
  부산: 'Busan',
  대전: 'Daejeon',
  원격: 'Remote',
  대구: 'Daegu',
  광주: 'Gwangju',
  울산: 'Ulsan',
  세종: 'Sejong',
  강원: 'Gangwon',
  제주: 'Jeju',
}
export const SIDO_LABEL = localized<(sido: string) => string>({ ko: (sido) => sido, en: (sido) => SIDO_EN[sido] ?? sido })
export const SIDO_ALL = localized<(sido: string) => string>({ ko: (sido) => `${sido} 전체`, en: (sido) => `All of ${sido}` })
export const MAX_REGIONS = 5
export const REGION_ROW = { height: 46, gap: spacing[1], sidoWidth: 112 } as const
export const COUNT_LOCALE = 'en-US'
export const MORE_LABEL = localized<(first: string, more: number) => string>({ ko: (first, more) => `${first} 외 ${more}`, en: (first, more) => `${first} +${more}` })
export const TITLE_JOINER = ' · '

export const BOOKMARK_KEYS = [QUERY_KEYS.postings.all, QUERY_KEYS.search.postings, QUERY_KEYS.me.bookmarks] as const

export const CONTACT_ROUTE = '/contact'
export const JOB_FILTER_ROUTE = '/job-filter'
export const PORTFOLIO_KIND = 'PORTFOLIO'
export const AI_ORIGIN = 'AI'


export const BOOKMARK_LABEL = localized({ ko: '북마크', en: 'Bookmarks' })
export const UNBOOKMARK_LABEL = localized({ ko: '북마크 해제', en: 'Remove bookmark' })
export const BOOKMARK_ACTION = 'bookmark'
export const SHARE_LABEL = localized({ ko: '공유', en: 'Share' })
export const SEND_TO_BOT = localized({ ko: 'Bot한테 보내기', en: 'Send to Bot' })
export const APPLY_LABEL = localized({ ko: '지원하기', en: 'Apply' })
export const APPLIED_LABEL = localized({ ko: '지원 완료', en: 'Applied' })
export const APPLY_TITLE = localized({ ko: '어떤 서류로 지원할까요?', en: 'Which document should you apply with?' })
export const APPLY_PENDING = localized({ ko: '지원하는 중…', en: 'Applying…' })
export const APPLY_SUBMIT = localized({ ko: '이 서류로 지원하기', en: 'Apply with this document' })
export const APPLY_DONE = localized({ ko: '지원했어요', en: 'Applied' })
export const APPLY_FAILED = { title: localized({ ko: '지원하지 못했어요', en: 'Couldn’t apply' }), body: localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' }) } as const
export const CLOSE_LABEL = localized({ ko: '닫기', en: 'Close' })
export const JOBS_TITLE = localized({ ko: '채용공고', en: 'Jobs' })
export const SEARCH_LABEL = localized({ ko: '검색', en: 'Search' })
export const ALL_LABEL = localized({ ko: '전체', en: 'All' })
export const SORT_LABEL = localized<(sort: string) => string>({ ko: (sort) => `정렬, ${sort}`, en: (sort) => `Sort, ${sort}` })
export const SHOW_POSTINGS = localized({ ko: '공고 보기', en: 'View posting' })
export const SHOW_POSTINGS_COUNT = localized<(count: string) => string>({ ko: (count) => `공고 ${count}개 보기`, en: (count) => `Show ${count} ${count === '1' ? 'posting' : 'postings'}` })
export const POSTINGS_COUNT = localized<(count: string) => string>({ ko: (count) => `공고 ${count}개`, en: (count) => `${count} ${count === '1' ? 'posting' : 'postings'}` })
export const POSTINGS_LOAD_FAILED = [localized({ ko: '공고를 불러오지 못했어요.', en: 'Couldn’t load postings.' }), localized({ ko: '잠시 후 다시 열어 주세요.', en: 'Please reopen in a moment.' })] as const
export const RESET_LABEL = localized({ ko: '초기화', en: 'Reset' })
export const SKILL_SEARCH_PLACEHOLDER = localized({ ko: '기술 검색', en: 'Search skills' })
export const SKILL_COPY = { found: localized({ ko: '검색 결과', en: 'Search results' }), none: localized({ ko: '맞는 기술이 없어요. 다른 이름으로 찾아보세요.', en: 'No matching skills. Try a different name.' }), selected: localized({ ko: '선택한 기술', en: 'Selected skills' }), mine: localized({ ko: '내 프로필 기술', en: 'Skills on my profile' }), popular: localized({ ko: '많이 찾는 기술', en: 'Popular skills' }) } as const
export const PHONE_PLACEHOLDER = '010-1234-5678'
export const EMAIL_PLACEHOLDER = 'name@example.com'
export const MOVED_NONE = localized({ ko: '번호를 연결했어요', en: 'Number linked' })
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
