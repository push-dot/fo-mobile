import type { SkeletonRowsShape } from '@/shared/components'
import type { LabeledOption, SearchSort, SearchTabMeta } from './types'

export const TRENDING_STALE_MS = 5 * 60_000

export const SEARCH_PAGE_LIMIT = 20
export const SEARCH_DEBOUNCE_MS = 250
export const RECENT_SEARCH_LIMIT = 10
export const SEARCH_ERROR_LINES = ['검색하지 못했어요.', '잠시 후 다시 시도해 주세요.'] as const
export const SEARCH_RETRY_LABEL = '다시 시도'
export const SEARCH_EMPTY = '검색 결과가 없어요'

export const DEFAULT_SEARCH_SORT: SearchSort = 'relevance'
export const SEARCH_SORTS: LabeledOption<SearchSort>[] = [{ key: 'relevance', label: '관련도순' }]

export const TABS: SearchTabMeta[] = [
  { key: 'postings', label: '공고', unit: '개' },
  { key: 'people', label: '사람', unit: '명' },
  { key: 'posts', label: '게시글', unit: '개' },
]

export const SEARCH_COUNTS_PATH = 'search/counts'

export const SEARCH_PLACEHOLDER = '회사, 직무, 기술 검색'
export const SEARCH_INPUT_LABEL = '검색어'
export const CLEAR_QUERY_LABEL = '검색어 지우기'
export const RECENT_TITLE = '최근 검색'
export const RECENT_CLEAR = '모두 지우기'
export const REMOVE_SUFFIX = ' 지우기'
export const POPULAR_TITLE = '지금 많이 찾는 검색어'
export const RANK_SUFFIX = '위 '
export const SORT_PREFIX = '정렬, '
export const COMMENT_PREFIX = '댓글 '
export const MORE_MARK = '+'
export const BOOKMARK_LABEL = '북마크'
export const UNBOOKMARK_LABEL = '북마크 해제'

export const SEARCH_ITEM_SIZE = 96
export const LIST_BOTTOM = 32
export const PERSON_AVATAR = 48
export const POSTING_LOGO = { size: 56, initialSize: 21, initialLine: 26 } as const
export const SEARCH_BAR = { height: 44, radius: 22, closePadding: 18, barMargin: 16, closeWidth: 64, gap: 10, itemInsets: 26, clearDot: 20, barHeight: 56 } as const

export const SEARCH_SKELETON: SkeletonRowsShape = {
  count: 5,
  lead: { size: 56, radius: 16 },
  lines: [
    { width: '30%', height: 12 },
    { width: '75%', height: 16 },
    { width: '45%', height: 12 },
  ],
}

export const PERSON_ROW_LAYOUT = { chevIconSize: 18, rowGap: 14, rowPaddingVertical: 14 }

export const POST_ROW_LAYOUT = { chatIconSize: 14 }

export const POSTING_ROW_LAYOUT = { pressableHitSlop: 14, bookmarkIconSize: 20 }

export const SEARCH_BAR_IOS_LAYOUT = { searchIconSize: 18, pressableHitSlop: 12, xIconSize: 12 }

export const SEARCH_BAR_LAYOUT = { searchIconSize: 18, pressableHitSlop: 12, xIconSize: 12, barZIndex: 3 }

export const SEARCH_POPULAR_LAYOUT = { rankWidth: 16 }

export const SEARCH_RECENTS_LAYOUT = { pressableHitSlop: 12, clockIconSize: 18, xIconSize: 16, removeWidth: 44, removeHeight: 44 }

export const SEARCH_RESULTS_HEADER_LAYOUT = { skeletonWidth: 120, skeletonHeight: 12 }

export const SEARCH_SORT_MENU_LAYOUT = { downIconSize: 14, triggerMinHeight: 44 }
