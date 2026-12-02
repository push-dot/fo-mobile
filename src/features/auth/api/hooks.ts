import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import { consentsQuery } from '@/features/consent'
import { saveTerms, sendPhoneCode } from './fetchers'
import type { SaveTermsVars } from '../types'

export const useSendPhoneCode = () => useMutation({ mutationFn: sendPhoneCode })

export const useSaveTerms = () => useMutation({ mutationFn: ({ accessToken, marketing }: SaveTermsVars) => saveTerms(accessToken, marketing) })

export const useSaveReconsent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (marketing: boolean) => saveTerms(undefined, marketing),
    onSuccess: (consent) => qc.setQueryData(consentsQuery.queryKey, consent),
  })
}

export const useFetchConsents = () => {
  const qc = useQueryClient()
  return useCallback(() => qc.fetchQuery(consentsQuery), [qc])
}
