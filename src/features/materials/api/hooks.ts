import { useInfiniteQuery, useMutation, useQuery, useQueryClient, type MutationOptions, type QueryClient } from '@tanstack/react-query'
import { loadNextPage } from '@/shared/utils'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { MY_LISTS } from '../constants'
import type { MaterialKind, MaterialsFilter, MaterialsPage, Pages, Target } from '../types'
import { withoutMaterial } from '../utils/material-row'
import { deleteMaterial, fetchMaterial, fetchMaterials, restoreMaterial } from './fetchers'

export const deleteOptions = (
  qc: QueryClient,
  remove: (kind: MaterialKind, id: string) => Promise<unknown>,
): MutationOptions<unknown, Error, Target, [readonly unknown[], Pages | undefined][]> => ({
  mutationFn: ({ kind, id }) => remove(kind, id),
  onMutate: async ({ kind, id }) => {
    await qc.cancelQueries({ queryKey: QUERY_KEYS.materials.list })
    const before = qc.getQueriesData<Pages>({ queryKey: QUERY_KEYS.materials.list })
    qc.setQueriesData<Pages>({ queryKey: QUERY_KEYS.materials.list }, (prev) => prev && { ...prev, pages: prev.pages.map((p) => ({ ...p, page: withoutMaterial(p.page, kind, id) })) })
    return before
  },
  onError: (_error, _target, before) => before?.forEach(([key, data]) => qc.setQueryData(key, data)),
})

const joined = (data: Pages): MaterialsPage => {
  const [first, ...rest] = data.pages.map((p) => p.page)
  if (!first) return { counts: { doc: 0, bookmark: 0, link: 0 }, sections: [] }
  return {
    counts: first.counts,
    sections: first.sections.map((s, i) => ({
      ...s,
      items: [...s.items, ...rest.flatMap((p) => p.sections[i]?.items ?? [])],
      hasMore: data.pages[data.pages.length - 1]?.page.sections[i]?.hasMore ?? false,
    })),
  }
}

export const useMaterials = ({ tab, q, bot }: MaterialsFilter) => {
  const r = useInfiniteQuery({
    queryKey: [...QUERY_KEYS.materials.list, tab, q.trim(), bot],
    queryFn: ({ pageParam }) => fetchMaterials({ tab, q: q.trim(), bot }, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.next ?? undefined,
    staleTime: 0,
    placeholderData: (prev, prevQuery) => (prevQuery?.queryKey[2] === tab ? prev : undefined),
    select: joined,
  })
  return {
    data: r.data,
    isLoading: r.isLoading,
    isError: r.isError,
    refetch: () => void r.refetch(),
    loadMore: loadNextPage(r),
  }
}

export const useMaterialDetail = (kind: MaterialKind, id: string) => {
  const r = useQuery({ queryKey: [...QUERY_KEYS.materials.all, 'detail', kind, id], queryFn: () => fetchMaterial(kind, id) })
  return { data: r.data, isLoading: r.isLoading, isError: r.isError, refetch: () => void r.refetch() }
}

export const useRefreshMaterials = () => {
  const qc = useQueryClient()
  return () => {
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.materials.all })
    MY_LISTS.forEach((queryKey) => void qc.invalidateQueries({ queryKey }))
  }
}

export const useDeleteMaterial = () => {
  const qc = useQueryClient()
  const refresh = useRefreshMaterials()
  const m = useMutation({ ...deleteOptions(qc, deleteMaterial), onSettled: refresh })
  return async (kind: MaterialKind, id: string) => void (await m.mutateAsync({ kind, id }))
}

export const useRestoreMaterial = () => {
  const refresh = useRefreshMaterials()
  const m = useMutation({ mutationFn: ({ kind, id }: Target) => restoreMaterial(kind, id), onSettled: refresh })
  return async (kind: MaterialKind, id: string) => void (await m.mutateAsync({ kind, id }))
}
