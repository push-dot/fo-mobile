import { useMutation, useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { verifyPurchase } from './fetchers'

export const useVerifyPurchase = () => useMutation({ mutationFn: verifyPurchase })

export const useRefreshAccount = () => {
  const qc = useQueryClient()
  return () => {
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.chat.account })
  }
}

export const usePurchaseRecovery = () => {
  const qc = useQueryClient()
  return (recover: () => Promise<string[]>) =>
    qc.fetchQuery({ queryKey: QUERY_KEYS.billing.recovery, queryFn: recover, staleTime: 0, gcTime: 0, retry: false })
}
