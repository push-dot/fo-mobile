import { queryOptions, useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import type { ConsentCallbacks, Consents } from '../types'
import { allowAiReadMyFiles, fetchConsents, updateMarketingConsent, updateReferenceConsent } from './fetchers'

export const consentsQuery = queryOptions({ queryKey: QUERY_KEYS.me.consents, queryFn: fetchConsents })

export const useConsents = () => useQuery(consentsQuery)

export const usePrefetchConsents = () => {
  const qc = useQueryClient()
  return () => void qc.prefetchQuery(consentsQuery)
}

export const ensureConsents = (qc: QueryClient) => qc.ensureQueryData(consentsQuery).catch(() => null)

export const grantReferenceAccess = async (qc: QueryClient) => {
  const consents = await updateReferenceConsent(true)
  await allowAiReadMyFiles()
  qc.setQueryData(consentsQuery.queryKey, consents)
  void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.settings })
  return consents
}

export const useReferenceConsentAccess = () => {
  const qc = useQueryClient()
  return { ensure: () => ensureConsents(qc), grant: () => grantReferenceAccess(qc) }
}

export const useGrantReferenceAccess = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: () => grantReferenceAccess(qc) })
}

export const useReferenceConsentQuery = (onError?: (error: unknown) => void) => {
  const qc = useQueryClient()
  const q = useQuery(consentsQuery)
  const m = useMutation({
    mutationFn: updateReferenceConsent,
    onSuccess: (data) => qc.setQueryData(consentsQuery.queryKey, data),
    onError,
  })
  const grant = useMutation({ mutationFn: () => grantReferenceAccess(qc), onError })
  return { data: q.data, save: m.mutate, grant: grant.mutate, saving: m.isPending }
}

export const useMarketingConsentQuery = (callbacks: ConsentCallbacks<Consents> = {}) => {
  const qc = useQueryClient()
  const q = useQuery(consentsQuery)
  const m = useMutation({
    mutationFn: updateMarketingConsent,
    onSuccess: (data) => {
      qc.setQueryData(consentsQuery.queryKey, data)
      callbacks.onSuccess?.(data)
    },
    onError: callbacks.onError,
  })
  return { on: !!q.data?.terms?.marketing, save: m.mutate }
}
