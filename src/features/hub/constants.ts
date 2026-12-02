import type { SkeletonRowsShape } from '@/shared/components'
import { hitSlopTo } from '@/theme/hit-target'
import { type } from '@/theme/tokens'
import type { Explore, LabeledOption, SheetFilters, TenureChip } from './types'

export { CAREER_STATUSES, HUB_CATEGORIES } from '@push/api-client'

export const PROPOSAL_MAX = 500

export const OFFER_COMPANY_NOT_VERIFIED = '회사 인증을 해야 제안할 수 있어요.'
export const OFFER_ERRORS = {
  CONFLICT: '이미 제안을 보냈어요.',
  COMPANY_NOT_VERIFIED: OFFER_COMPANY_NOT_VERIFIED,
  BLOCKED: '지금은 이 사람에게 제안을 보낼 수 없어요.',
  FORBIDDEN: '이 사람은 지금 제안을 받지 않아요.',
} as const
export const OFFER_FAILED = '제안을 보내지 못했어요. 잠시 후 다시 시도해 주세요.'

export const EMPTY_SHEET: SheetFilters = { tenure: [], status: [], explore: 'recommended' }
export const DEFAULT_EXPLORE: Explore = 'recommended'

export const TENURE_CHIPS: TenureChip[] = [
  { label: '0–2년', keys: ['0', '1-2'] },
  { label: '3–5년', keys: ['3-5'] },
  { label: '6–9년', keys: ['6-9'] },
  { label: '10년+', keys: ['10+'] },
]

export const EXPLORE_CHIPS: LabeledOption<Explore>[] = [
  { key: 'recommended', label: '추천' },
  { key: 'received', label: '제안' },
  { key: 'offers', label: '보낸 제안' },
]

export const SENT_OFFERS_FILTER = { explore: 'offers' } as const

export const PROPOSAL_ROUTE = '/proposal'
export const HUB_FILTER_ROUTE = '/hub-filter'
export const PEOPLE_TAB = 'people'

export const NEWCOMER = '신입'
export const TENURE_SUFFIX = '년차'
export const JOINER = ' · '
export const HUB_TITLE = '허브'
export const ALL_LABEL = '전체'
export const MY_PROFILE = '내 프로필'
export const SEARCH_PEOPLE = '이름, 직무, 기술 검색'
export const FILTER_LABEL = '필터'
export const FILTER_RESET = '필터 초기화'
export const RESET_LABEL = '초기화'
export const PROFILE_LOAD_FAILED = '프로필을 불러오지 못했어요.'
export const NO_PROFILES = ['조건에 맞는 프로필이 없어요.'] as const
export const SHOW_PROFILES = '프로필 보기'
export const SHOW_PROFILES_COUNT = { head: '프로필 ', tail: '개 보기' } as const
export const FILTER_GROUPS = { tenure: '재직 기간', status: '커리어 상태', explore: '탐색' } as const
export const PROPOSAL_TITLE = '제안하기'
export const PROPOSAL_TO_SUFFIX = ' 님에게'
export const PROPOSAL_MESSAGE = '메시지'
export const PROPOSAL_PLACEHOLDER = '어떤 이야기를 나누고 싶은지 적어 주세요'
export const PROPOSAL_SEND = '제안 보내기'
export const OFFER_SENT = '제안 보냄'
export const FOLLOW = '팔로우'
export const FOLLOWING = '팔로잉'
export const SHARE = '공유'
export const SHARE_SYMBOL = 'square.and.arrow.up' as const
export const OFFER_SYMBOL = 'paperplane' as const

export const PROFILE_AVATAR = 52
export const PROPOSAL_AVATAR = 44
export const PROFILE_ITEM_SIZE = 88
export const ACTION_BUTTON = { height: 44, minWidth: 40, paddingX: 10, radius: 22, icon: 22 } as const
export const FILTER_BUTTON_HEIGHT = 28
export const RESET_HIT_SIDE = 12
export const ERROR_TOP = 32
export const END_REACHED_THRESHOLD = 0.5
export const SCROLL_THROTTLE = 64

export const HUB_SKELETON: SkeletonRowsShape = {
  count: 5,
  lead: { size: 52, radius: 26 },
  lines: [
    { width: '40%', height: 12 },
    { width: '85%', height: 16 },
    { width: '60%', height: 12 },
  ],
}
export const HUB_HEADER_GAP = { ios: 14, default: 6 } as const
export const RESET_HIT = { ...hitSlopTo(type.c1.lineHeight), left: RESET_HIT_SIDE, right: RESET_HIT_SIDE }

export const FILTER_BUTTON_LAYOUT = { pressableHitSlop: 8, filterIconSize: 16 }

export const HUB_FILTER_SHEET_LAYOUT = { gapGap: 14 }

export const PROFILE_ACTION_LAYOUT = { pressableHitSlop: 4 }

export const PROFILE_ROW_LAYOUT = { chevIconSize: 18, rowGap: 14, rowPaddingVertical: 14, companyMarginTop: 2 }

export const PROPOSAL_SHEET_LAYOUT = { sheetGap: 14 }

export const TENURE_BUCKET_MAX = { junior: 2, mid: 5, senior: 9 }
