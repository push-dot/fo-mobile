import { infiniteQueryOptions, queryOptions, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { JobCategory, ProfileFilters } from '@push/api-client'
import { loadNextPage } from '@/shared/utils'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { SENT_OFFERS_FILTER } from '../constants'
import type { SheetFilters } from '../types'
import { profileQuery } from './schemas'
import { sendOfferError } from '../utils/send-offer-error'
import { fetchProfile, fetchProfileCount, fetchProfileList, followProfile, sendProfileOffer, unfollowProfile } from './fetchers'

export const profileListQuery = (category: JobCategory[], sheet: SheetFilters) =>
  infiniteQueryOptions({
    queryKey: [...QUERY_KEYS.profiles, 'list', category, sheet],
    queryFn: ({ pageParam }) => fetchProfileList(category, sheet, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.page.nextCursor ?? undefined,
  })

export const useProfileList = (category: JobCategory[], sheet: SheetFilters) => useInfiniteQuery(profileListQuery(category, sheet))

export const useProfileFeed = (category: JobCategory[], sheet: SheetFilters) => {
  const list = useProfileList(category, sheet)
  const items = list.data?.pages.flatMap((p) => p.data) ?? []
  return {
    items,
    isPending: list.isPending,
    isError: list.isError,
    isEmpty: !list.isPending && !list.isError && items.length === 0,
    isFetchingNextPage: list.isFetchingNextPage,
    loadMore: loadNextPage(list),
  }
}

const useProfileCount = (key: unknown[], query: ProfileFilters) =>
  useQuery({ queryKey: [...QUERY_KEYS.profiles, 'count', ...key], queryFn: () => fetchProfileCount(query) }).data?.page.total

export const useFilteredProfileCount = (category: JobCategory[], sheet: SheetFilters) => useProfileCount([category, sheet], profileQuery(category, sheet))

export const useSentOfferCount = () => useProfileCount(['offers'], SENT_OFFERS_FILTER)

export const useSendOffer = (userId: string, message: string, onDone: () => void, onFail: (message: string) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => sendProfileOffer(userId, message.trim()),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.profiles })
      onDone()
    },
    onError: (e) => onFail(sendOfferError(e)),
  })
}

export const profileDetailQuery = (id: string) => queryOptions({ queryKey: [...QUERY_KEYS.profiles, 'detail', id], queryFn: () => fetchProfile(id) })

export const usePrefetchProfile = () => {
  const qc = useQueryClient()
  return (id: string) => void qc.prefetchQuery(profileDetailQuery(id))
}

export const useProfile = (id: string) => useQuery(profileDetailQuery(id))

export const useFollow = (id: string) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (on: boolean) => (on ? followProfile(id) : unfollowProfile(id)),
    onSettled: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.profiles }),
  })
}

export const usePrefetchProfileList = () => {
  const qc = useQueryClient()
  return (category: JobCategory[], sheet: SheetFilters) => void qc.prefetchInfiniteQuery(profileListQuery(category, sheet))
}
