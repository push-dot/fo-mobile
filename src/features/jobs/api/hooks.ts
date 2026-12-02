import { keepPreviousData, queryOptions, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { BOOKMARK_KEYS } from '../constants'
import type { PostingDetail, PostingFilters } from '@push/api-client'
import { loadNextPage } from '@/shared/utils'
import type { ApplyBody, Filters } from '../types'
import { patchPostingBookmark } from '../utils/bookmark-invalidation'
import { applyDoc, toQuery } from './schemas'
import {
  applyToPosting,
  fetchApplyDocs,
  fetchContact,
  fetchMyProfile,
  fetchPosting,
  fetchPostingCount,
  fetchPostingLocations,
  fetchPostingPages,
  sendContactEmailCode,
  sendContactPhoneCode,
  togglePostingBookmark,
  verifyContactEmail,
  verifyContactPhone,
} from './fetchers'

export const usePostingPages = (f: PostingFilters) =>
  useInfiniteQuery({
    queryKey: [...QUERY_KEYS.postings.all, 'list', f],
    queryFn: ({ pageParam }) => fetchPostingPages(f, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.page.nextCursor ?? undefined,
  })

export const usePostingList = (f: PostingFilters) => {
  const q = usePostingPages(f)
  return {
    items: q.data?.pages.flatMap((p) => p.data) ?? [],
    total: q.data?.pages[0]?.page.total,
    isPending: q.isPending,
    isError: q.isError,
    isFetchingNextPage: q.isFetchingNextPage,
    loadMore: loadNextPage(q),
  }
}

export const useToggleBookmark = () => {
  const qc = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: togglePostingBookmark,
    onMutate: async (p) => {
      const interrupted = BOOKMARK_KEYS.flatMap((queryKey) => qc.getQueryCache().findAll({ queryKey, fetchStatus: 'fetching' })).map((q) => q.queryKey)
      await Promise.all(BOOKMARK_KEYS.map((queryKey) => qc.cancelQueries({ queryKey })))
      const before = BOOKMARK_KEYS.flatMap((queryKey) => qc.getQueriesData({ queryKey })).filter(([, old]) => patchPostingBookmark(old, p.id, !p.bookmarked) !== old)
      for (const [key, old] of before) qc.setQueryData(key, patchPostingBookmark(old, p.id, !p.bookmarked))
      return { before, interrupted }
    },
    onError: (_e, _p, ctx) => {
      ctx?.before.forEach(([key, data]) => qc.setQueryData(key, data))
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.postings.all })
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.search.postings })
    },
    onSettled: (_d, _e, _p, ctx) =>
      Promise.all([
        qc.invalidateQueries({ queryKey: QUERY_KEYS.me.bookmarks }),
        qc.invalidateQueries({ queryKey: QUERY_KEYS.calendar }),
        ...(ctx?.interrupted ?? []).map((queryKey) => qc.invalidateQueries({ queryKey, exact: true })),
      ]),
  })
  return mutate
}

export const usePostingCount = (draft: Filters) =>
  useQuery({
    queryKey: [...QUERY_KEYS.postings.all, 'count', toQuery(draft)],
    queryFn: () => fetchPostingCount(draft),
    placeholderData: keepPreviousData,
  })

export const useProfile = () => useQuery({ queryKey: QUERY_KEYS.me.profile, queryFn: fetchMyProfile, retry: false })

export const usePostingLocations = (draft: Filters) =>
  useQuery({
    queryKey: [...QUERY_KEYS.postings.all, 'locations', toQuery({ ...draft, location: [] })],
    queryFn: () => fetchPostingLocations(draft),
    placeholderData: keepPreviousData,
  })

export const postingDetailQuery = (id: string) => queryOptions({ queryKey: [...QUERY_KEYS.postings.all, 'detail', id], queryFn: () => fetchPosting(id) })

export const useApplyPosting = (postingId: string, onApplied: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: ApplyBody) => applyToPosting(postingId, body),
    onSuccess: () => {
      qc.setQueryData(postingDetailQuery(postingId).queryKey, (p: PostingDetail | undefined) => (p ? { ...p, applied: true } : p))
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.postings.all })
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.calendar })
      onApplied()
    },
  })
}

export const useApplyDocs = (enabled: boolean) =>
  useQuery({
    queryKey: QUERY_KEYS.me.applyDocs,
    queryFn: fetchApplyDocs,
    select: (r) => r.data.map((item) => applyDoc(item)),
    enabled,
  })

export const usePrefetchPosting = () => {
  const qc = useQueryClient()
  return (id: string) => void qc.prefetchQuery(postingDetailQuery(id))
}

export const usePosting = (id: string) => useQuery({ ...postingDetailQuery(id), enabled: id.length > 0 })

export const useContact = () => useQuery({ queryKey: QUERY_KEYS.me.contact, queryFn: fetchContact })

const useRefreshContact = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: QUERY_KEYS.me.contact })
}

export const useSendContactPhoneCode = () => useMutation({ mutationFn: sendContactPhoneCode })

export const useVerifyContactPhone = () => {
  const refresh = useRefreshContact()
  return useMutation({ mutationFn: verifyContactPhone, onSuccess: refresh })
}

export const useSendContactEmailCode = () => {
  const refresh = useRefreshContact()
  return useMutation({ mutationFn: sendContactEmailCode, onSuccess: (sent) => ('verified' in sent ? refresh() : undefined) })
}

export const useVerifyContactEmail = () => {
  const refresh = useRefreshContact()
  return useMutation({ mutationFn: verifyContactEmail, onSuccess: refresh })
}
