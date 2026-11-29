import { infiniteQueryOptions, queryOptions, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { JobCategory, ProfileFilters } from '@push/api-client'
import { queryClient } from '@/providers/query-client'
import { sendOfferError, type SheetFilters } from '../utils'
import { fetchProfile, fetchProfileCount, fetchProfileList, followProfile, sendProfileOffer, unfollowProfile } from './fetchers'

export const profileListQuery = (category: JobCategory[], sheet: SheetFilters) =>
  infiniteQueryOptions({
    queryKey: ['profiles', 'list', category, sheet],
    queryFn: ({ pageParam }) => fetchProfileList(category, sheet, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.page.nextCursor ?? undefined,
  })

export const useProfileList = (category: JobCategory[], sheet: SheetFilters) => useInfiniteQuery(profileListQuery(category, sheet))

export const useProfileCount = (key: unknown[], query: ProfileFilters, enabled: boolean) =>
  useQuery({ queryKey: ['profiles', 'count', ...key], queryFn: () => fetchProfileCount(query), enabled }).data?.page.total

export const useSendOffer = (userId: string, message: string, onDone: () => void, onFail: (message: string) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => sendProfileOffer(userId, message.trim()),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['profiles'] })
      onDone()
    },
    onError: (e) =>
      onFail(sendOfferError(e)),
  })
}

export const profileDetailQuery = (id: string) => queryOptions({ queryKey: ['profiles', 'detail', id], queryFn: () => fetchProfile(id) })

export const prefetchProfile = (id: string) => void queryClient.prefetchQuery(profileDetailQuery(id))

export const useProfile = (id: string) => useQuery(profileDetailQuery(id))

export const useFollow = (id: string) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (on: boolean) => (on ? followProfile(id) : unfollowProfile(id)),
    onSettled: () => qc.invalidateQueries({ queryKey: ['profiles'] }),
  })
}
