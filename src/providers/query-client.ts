import { ApiError } from '@push/api-client'
import { QueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { onSessionClearing } from '@/shared/infrastructure/session-events'
import { CLIENT_ERROR_STATUS, QUERY_GC_MS, QUERY_MAX_RETRIES, QUERY_STALE_MS } from './constants'

export const shouldRetry = (failureCount: number, error: unknown) =>
  !(error instanceof ApiError && error.status >= CLIENT_ERROR_STATUS.min && error.status < CLIENT_ERROR_STATUS.max) && failureCount < QUERY_MAX_RETRIES

export const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: QUERY_STALE_MS, gcTime: QUERY_GC_MS, retry: shouldRetry } } })

export const clearQueryCache = async () => {
  await queryClient.cancelQueries()
  queryClient.clear()
}

export const useSessionCacheReset = () => useEffect(() => onSessionClearing(clearQueryCache), [])
