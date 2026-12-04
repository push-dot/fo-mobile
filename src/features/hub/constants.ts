import { localized, plural } from '@/shared/i18n'
import type { SkeletonRowsShape } from '@/shared/components'
import { hitSlopTo } from '@/theme/hit-target'
import { type } from '@/theme/tokens'
import type { Explore, LabeledOption, SheetFilters, TenureChip } from './types'

export { CAREER_STATUSES, HUB_CATEGORIES } from '@/shared/i18n'

export const PROPOSAL_MAX = 500

export const OFFER_COMPANY_NOT_VERIFIED = localized({ ko: '회사 인증을 해야 제안할 수 있어요.', en: 'Verify your company to send offers.' })
export const OFFER_ERRORS = {
  CONFLICT: localized({ ko: '이미 제안을 보냈어요.', en: 'You already sent an offer.' }),
  COMPANY_NOT_VERIFIED: OFFER_COMPANY_NOT_VERIFIED,
  BLOCKED: localized({ ko: '지금은 이 사람에게 제안을 보낼 수 없어요.', en: 'You can’t send this person an offer right now.' }),
  FORBIDDEN: localized({ ko: '이 사람은 지금 제안을 받지 않아요.', en: 'This person isn’t taking offers right now.' }),
} as const
export const OFFER_FAILED = localized({ ko: '제안을 보내지 못했어요. 잠시 후 다시 시도해 주세요.', en: 'Couldn’t send the offer. Please try again in a moment.' })

export const EMPTY_SHEET: SheetFilters = { tenure: [], status: [], explore: 'recommended' }
export const DEFAULT_EXPLORE: Explore = 'recommended'

export const TENURE_CHIPS: TenureChip[] = [
  { label: localized({ ko: '0–2년', en: '0–2 yrs' }), keys: ['0', '1-2'] },
  { label: localized({ ko: '3–5년', en: '3–5 yrs' }), keys: ['3-5'] },
  { label: localized({ ko: '6–9년', en: '6–9 yrs' }), keys: ['6-9'] },
  { label: localized({ ko: '10년+', en: '10+ yrs' }), keys: ['10+'] },
]

export const EXPLORE_CHIPS: LabeledOption<Explore>[] = [
  { key: 'recommended', label: localized({ ko: '추천', en: 'Recommended' }) },
  { key: 'received', label: localized({ ko: '제안', en: 'Offers' }) },
  { key: 'offers', label: localized({ ko: '보낸 제안', en: 'Sent' }) },
]

export const SENT_OFFERS_FILTER = { explore: 'offers' } as const

export const PROPOSAL_ROUTE = '/proposal'
export const HUB_FILTER_ROUTE = '/hub-filter'
export const PEOPLE_TAB = 'people'

export const NEWCOMER = localized({ ko: '신입', en: 'Entry level' })
export const TENURE_LABEL = localized<(years: number) => string>({ ko: (years) => `${years}년차`, en: (years) => `${years} ${plural(years, 'yr')}` })
export const JOINER = ' · '
export const HUB_TITLE = localized({ ko: '허브', en: 'Hub' })
export const ALL_LABEL = localized({ ko: '전체', en: 'All' })
export const MY_PROFILE = localized({ ko: '내 프로필', en: 'My profile' })
export const SEARCH_PEOPLE = localized({ ko: '이름, 직무, 기술 검색', en: 'Search names, roles, skills' })
export const FILTER_LABEL = localized({ ko: '필터', en: 'Filters' })
export const FILTER_RESET = localized({ ko: '필터 초기화', en: 'Reset filters' })
export const RESET_LABEL = localized({ ko: '초기화', en: 'Reset' })
export const PROFILE_LOAD_FAILED = localized({ ko: '프로필을 불러오지 못했어요.', en: 'Couldn’t load profiles.' })
export const NO_PROFILES = [localized({ ko: '조건에 맞는 프로필이 없어요.', en: 'No profiles match your filters.' })] as const
export const SHOW_PROFILES = localized({ ko: '프로필 보기', en: 'View profile' })
export const SHOW_PROFILES_COUNT = localized<(count: number) => string>({ ko: (count) => `프로필 ${count}개 보기`, en: (count) => `Show ${count} ${plural(count, 'profile')}` })
export const FILTER_GROUPS = { tenure: localized({ ko: '재직 기간', en: 'Tenure' }), status: localized({ ko: '커리어 상태', en: 'Career status' }), explore: localized({ ko: '탐색', en: 'Explore' }) } as const
export const PROPOSAL_TITLE = localized({ ko: '제안하기', en: 'Send offer' })
export const PROPOSAL_TO = localized<(name: string) => string>({ ko: (name) => `${name} 님에게`, en: (name) => `To ${name}` })
export const PROPOSAL_MESSAGE = localized({ ko: '메시지', en: 'Message' })
export const PROPOSAL_PLACEHOLDER = localized({ ko: '어떤 이야기를 나누고 싶은지 적어 주세요', en: 'Write what you’d like to talk about' })
export const PROPOSAL_SEND = localized({ ko: '제안 보내기', en: 'Send offer' })
export const OFFER_SENT = localized({ ko: '제안 보냄', en: 'Offer sent' })
export const FOLLOW = localized({ ko: '팔로우', en: 'Follow' })
export const FOLLOWING = localized({ ko: '팔로잉', en: 'Following' })
export const SHARE = localized({ ko: '공유', en: 'Share' })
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
