import { localized, plural } from '@/shared/i18n'
import type { SkeletonRowsShape } from '@/shared/components'
import type { LabeledOption, SearchSort, SearchTabMeta } from './types'

export const TRENDING_STALE_MS = 5 * 60_000

export const SEARCH_PAGE_LIMIT = 20
export const SEARCH_DEBOUNCE_MS = 250
export const RECENT_SEARCH_LIMIT = 10
export const SEARCH_ERROR_LINES = [localized({ ko: '검색하지 못했어요.', en: 'Couldn’t search.' }), localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' })] as const
export const SEARCH_RETRY_LABEL = localized({ ko: '다시 시도', en: 'Try again' })
export const SEARCH_EMPTY = localized({ ko: '검색 결과가 없어요', en: 'No results' })

export const DEFAULT_SEARCH_SORT: SearchSort = 'relevance'
export const SEARCH_SORTS: LabeledOption<SearchSort>[] = [{ key: 'relevance', label: localized({ ko: '관련도순', en: 'Relevance' }) }]

export const TABS: SearchTabMeta[] = [
  { key: 'postings', label: localized({ ko: '공고', en: 'Posting' }), amount: localized<(count: string) => string>({ ko: (count) => `${count}개`, en: (count) => count }) },
  { key: 'people', label: localized({ ko: '사람', en: 'People' }), amount: localized<(count: string) => string>({ ko: (count) => `${count}명`, en: (count) => count }) },
  { key: 'posts', label: localized({ ko: '게시글', en: 'Posts' }), amount: localized<(count: string) => string>({ ko: (count) => `${count}개`, en: (count) => count }) },
]

export const SEARCH_COUNTS_PATH = 'search/counts'

export const SEARCH_PLACEHOLDER = localized({ ko: '회사, 직무, 기술 검색', en: 'Search companies, roles, skills' })
export const SEARCH_INPUT_LABEL = localized({ ko: '검색어', en: 'Search term' })
export const CLEAR_QUERY_LABEL = localized({ ko: '검색어 지우기', en: 'Clear search' })
export const RECENT_TITLE = localized({ ko: '최근 검색', en: 'Recent searches' })
export const RECENT_CLEAR = localized({ ko: '모두 지우기', en: 'Clear all' })
export const REMOVE_LABEL = localized<(term: string) => string>({ ko: (term) => `${term} 지우기`, en: (term) => `Remove ${term}` })
export const POPULAR_TITLE = localized({ ko: '지금 많이 찾는 검색어', en: 'Trending searches' })
export const RANK_LABEL = localized<(rank: number, term: string) => string>({ ko: (rank, term) => `${rank}위 ${term}`, en: (rank, term) => `No. ${rank} ${term}` })
export const SORT_LABEL = localized<(sort: string | undefined) => string>({ ko: (sort) => `정렬, ${sort}`, en: (sort) => `Sort, ${sort}` })
export const COMMENT_COUNT = localized<(count: number) => string>({ ko: (count) => `댓글 ${count}`, en: (count) => `${count} ${plural(count, 'comment')}` })
export const MORE_MARK = '+'
export const BOOKMARK_LABEL = localized({ ko: '북마크', en: 'Bookmarks' })
export const UNBOOKMARK_LABEL = localized({ ko: '북마크 해제', en: 'Remove bookmark' })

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
