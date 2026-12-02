import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { loadNextPage } from '@/shared/utils'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { TABS, TRENDING_STALE_MS } from '../constants'
import type { SearchItem, SearchSort, SearchTab } from '../types'
import { searchEnabled } from '../utils/search-enabled'
import { chipCount } from '../utils/search-tab'
import { fetchSearch, fetchSearchCounts, fetchTrending } from './fetchers'

export const useSearch = <T extends SearchTab>(q: string, type: T, sort: SearchSort, active = true) =>
  useInfiniteQuery({
    queryKey: [...QUERY_KEYS.search.all, type, q, sort],
    queryFn: ({ pageParam }) => fetchSearch(q, type, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.page.nextCursor ?? undefined,
    enabled: searchEnabled(q, active),
    placeholderData: keepPreviousData,
  })

export const useSearchCounts = (q: string) =>
  useQuery({
    queryKey: [...QUERY_KEYS.search.all, 'counts', q],
    queryFn: () => fetchSearchCounts(q),
    enabled: searchEnabled(q, true),
    placeholderData: keepPreviousData,
  })

export const useTrending = () => useQuery({ queryKey: [...QUERY_KEYS.search.all, 'trending'], queryFn: fetchTrending, staleTime: TRENDING_STALE_MS })

export const useTrendingSkills = () => useTrending().data?.skills.map((s) => s.id) ?? []

export const useTrendingTerms = () => useTrending().data?.terms ?? []

export const useSearchResults = (q: string, tab: SearchTab, sort: SearchSort) => {
  const results = {
    postings: useSearch(q, 'postings', sort, tab === 'postings'),
    people: useSearch(q, 'people', sort, tab === 'people'),
    posts: useSearch(q, 'posts', sort, tab === 'posts'),
  }
  const counts = useSearchCounts(q).data
  const active = results[tab]
  const loading = active.isPending || active.isPlaceholderData
  const pageItems = active.data?.pages.flatMap((p): SearchItem[] => p.data) ?? []
  const items = loading ? [] : pageItems
  const total = active.data?.pages[0]?.page.total
  return {
    chips: TABS.map((t) => ({ ...t, count: chipCount(results[t.key], counts?.[t.key]) })),
    loading,
    items,
    total: total ?? items.length,
    more: total === undefined && active.hasNextPage,
    isError: active.isError,
    isSuccess: active.isSuccess,
    refetch: () => void active.refetch(),
    loadMore: loadNextPage(active),
  }
}
